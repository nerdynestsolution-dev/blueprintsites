import { jsPDF } from 'jspdf';
import { BusinessSettingsMap, MenuCategory, MenuItem } from '../types/database';

/**
 * Checks whether a menu item has a verified, publishable price and is NOT
 * an unpublished sample placeholder.
 * Requirement: "Never generate a PDF containing unpublished placeholder prices."
 */
export function isMenuItemPublishableForPdf(item: MenuItem): boolean {
  if (!item.is_published) return false;
  if (item.is_sample_placeholder) return false;
  if (item.name.toUpperCase().includes('[SAMPLE PLACEHOLDER]')) return false;
  const normalizedPrice = (item.price || '').trim().toUpperCase();
  if (
    !normalizedPrice ||
    normalizedPrice === 'TBD' ||
    normalizedPrice.includes('PLACEHOLDER') ||
    normalizedPrice.includes('SAMPLE')
  ) {
    return false;
  }
  return true;
}

export function generateAndDownloadMenuPdf(
  categories: MenuCategory[],
  menuItems: MenuItem[],
  settings: BusinessSettingsMap
): { success: boolean; itemCount: number } {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 44;
  let y = 48;

  const drawHeaderBanner = () => {
    // Charcoal header bar
    doc.setFillColor(18, 17, 16);
    doc.rect(0, 0, pageWidth, 118, 'F');

    // Deep Sports-Bar Red accent strip
    doc.setFillColor(185, 28, 28);
    doc.rect(0, 114, pageWidth, 4, 'F');

    // Title
    doc.setTextColor(245, 242, 235);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('YOUR COMPANY NAME', margin, 44);

    doc.setTextColor(217, 119, 6);
    doc.setFontSize(11);
    doc.text('CLASSIC TAVERN & EVENT ROOM — OFFICIAL MENU & DRINKS GUIDE', margin, 62);

    // Contact & Address
    doc.setTextColor(220, 216, 210);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.text(
      `${settings.street_address}, ${settings.city_state_zip}  |  Phone: ${settings.phone_display}`,
      margin,
      82
    );
    doc.text(
      `Hours: Daily ${settings.hours_monday}  |  ${settings.kitchen_hours_note}  |  CASH ONLY (ATM On-Site)`,
      margin,
      98
    );

    y = 144;
  };

  const checkPageBreak = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 56) {
      doc.addPage();
      y = 50;
    }
  };

  drawHeaderBanner();

  const activeCategories = [...categories]
    .filter((c) => c.is_active)
    .sort((a, b) => a.display_order - b.display_order);

  const verifiedItems = menuItems.filter(isMenuItemPublishableForPdf);

  // Rotating Draft Beer Callout Box
  doc.setFillColor(248, 244, 236);
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(1);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 48, 4, 4, 'FD');

  doc.setTextColor(185, 28, 28);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('ROTATING DRAFT BEER SELECTION', margin + 12, y + 18);

  doc.setTextColor(40, 36, 32);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  const draftLines = doc.splitTextToSize(
    settings.rotating_draft_note ||
      "Our tap beers rotate regularly, so there's always something new to try. Stop in and see what's pouring!",
    pageWidth - margin * 2 - 24
  );
  doc.text(draftLines, margin + 12, y + 33);
  y += 68;

  if (verifiedItems.length === 0) {
    // Never output unpublished placeholder prices — print an authentic Menu & Taproom Info Sheet
    doc.setTextColor(28, 26, 23);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('FULL KITCHEN & ROTATING TAP LIST', margin, y);
    y += 22;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(65, 60, 55);
    const infoLines = doc.splitTextToSize(
      `${settings.business_name} features a full restaurant kitchen serving burgers, sandwiches, wings, appetizers, entrees, sides, and cold drinks alongside our rotating draft beer taps. Online menu item pricing is currently being updated by management. Please call ${settings.phone_display} or stop by ${settings.street_address} for today's kitchen menu and draft list.`,
      pageWidth - margin * 2
    );
    doc.text(infoLines, margin, y);
    y += infoLines.length * 15 + 20;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(185, 28, 28);
    doc.text('MENU CATEGORIES:', margin, y);
    y += 18;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(40, 36, 32);
    activeCategories.forEach((cat) => {
      doc.text(`• ${cat.name}`, margin + 10, y);
      y += 16;
    });
  } else {
    activeCategories.forEach((category) => {
      const catItems = verifiedItems
        .filter((item) => item.category_id === category.id)
        .sort((a, b) => a.display_order - b.display_order);

      if (catItems.length === 0) return;

      checkPageBreak(55);

      // Category Heading
      doc.setFillColor(28, 26, 23);
      doc.rect(margin, y, pageWidth - margin * 2, 24, 'F');
      doc.setTextColor(245, 242, 235);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.text(category.name.toUpperCase(), margin + 10, y + 16);
      y += 36;

      catItems.forEach((item) => {
        const descLines = item.description
          ? doc.splitTextToSize(item.description, pageWidth - margin * 2 - 90)
          : [];
        const blockHeight = 20 + descLines.length * 13 + 10;
        checkPageBreak(blockHeight);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(18, 17, 16);
        const titleText = item.is_featured ? `★ ${item.name}` : item.name;
        doc.text(titleText, margin + 4, y);

        // Price right-aligned
        doc.setTextColor(185, 28, 28);
        doc.text(item.price, pageWidth - margin - 4, y, { align: 'right' });

        y += 14;

        if (descLines.length > 0) {
          doc.setFont('helvetica', 'normal');
          doc.setFontSize(9.5);
          doc.setTextColor(85, 80, 75);
          doc.text(descLines, margin + 4, y);
          y += descLines.length * 12 + 4;
        }

        // Subtle divider line
        doc.setDrawColor(225, 220, 215);
        doc.setLineWidth(0.5);
        doc.line(margin + 4, y, pageWidth - margin - 4, y);
        y += 12;
      });

      y += 8;
    });
  }

  // Footer on every page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(185, 28, 28);
    doc.setLineWidth(1);
    doc.line(margin, pageHeight - 38, pageWidth - margin, pageHeight - 38);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(100, 95, 90);
    doc.text(
      `${settings.business_name} • ${settings.street_address}, ${settings.city_state_zip} • ${settings.phone_display} • Cash Only (ATM On-Site)`,
      margin,
      pageHeight - 24
    );
    doc.text(`Page ${i} of ${totalPages}`, pageWidth - margin, pageHeight - 24, {
      align: 'right',
    });
  }

  doc.save('Your-Company-Name-Menu.pdf');
  return { success: true, itemCount: verifiedItems.length };
}
