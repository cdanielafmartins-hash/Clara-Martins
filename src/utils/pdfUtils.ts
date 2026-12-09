import { jsPDF } from 'jspdf';
import {
  CERTIFICATIONS,
  EXPERIENCES,
  OTHER_EXPERIENCES,
  PERSONAL_PROFILE,
  PROFILE,
  TECHNICAL_SKILLS,
  UNIVERSITY_FORMATIONS,
  VERTICAL_TIMELINE,
} from '../data/cvData';

// Palette tokens matching the site's rose identity (RGB)
const COLORS = {
  canvas: [252, 236, 241] as [number, number, number], // #FCECF1
  sidebar: [248, 216, 227] as [number, number, number], // #F8D8E3
  darkHeader: [46, 19, 30] as [number, number, number], // #2E131E
  roseAccent: [194, 53, 100] as [number, number, number], // #C23564
  roseDeep: [158, 37, 77] as [number, number, number], // #9E254D
  ink: [43, 18, 27] as [number, number, number], // #2B121B
  inkMuted: [94, 56, 70] as [number, number, number], // #5E3846
  inkSubtle: [138, 86, 104] as [number, number, number], // #8A5668
  borderRose: [234, 186, 201] as [number, number, number], // #EABAC9
  white: [255, 255, 255] as [number, number, number],
  softPinkText: [248, 216, 227] as [number, number, number],
};

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 5000);
}

export function hasPdfSignature(buffer: ArrayBuffer): boolean {
  if (buffer.byteLength < 5) return false;
  const bytes = new Uint8Array(buffer, 0, 5);
  return (
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46 && // F
    bytes[4] === 0x2d // -
  );
}

async function loadResizedPortraitDataUrl(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const targetW = 360;
        const targetH = 440;
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }

        ctx.fillStyle = '#2E131E';
        ctx.fillRect(0, 0, targetW, targetH);

        const imgAspect = img.naturalWidth / img.naturalHeight;
        const targetAspect = targetW / targetH;
        let sx = 0;
        let sy = 0;
        let sw = img.naturalWidth;
        let sh = img.naturalHeight;

        if (imgAspect > targetAspect) {
          sw = img.naturalHeight * targetAspect;
          sx = (img.naturalWidth - sw) / 2;
        } else {
          sh = img.naturalWidth / targetAspect;
          sy = Math.max(0, (img.naturalHeight - sh) * 0.14);
        }

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
        resolve(canvas.toDataURL('image/jpeg', 0.88));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function buildCvPdfDocument(portraitDataUrl: string | null): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageW = 210;
  const pageH = 297;
  const sidebarW = 66;
  const mainX = sidebarW + 9;
  const mainW = pageW - mainX - 11;

  // ==========================================
  // PAGE 1 — Identidade, Resumo, Experiência
  // ==========================================
  doc.setFillColor(...COLORS.white);
  doc.rect(0, 0, pageW, pageH, 'F');

  doc.setFillColor(...COLORS.sidebar);
  doc.rect(0, 0, sidebarW, pageH, 'F');

  doc.setFillColor(...COLORS.darkHeader);
  doc.rect(0, 0, sidebarW, 64, 'F');

  if (portraitDataUrl) {
    const photoW = 35;
    const photoH = 43;
    const photoX = (sidebarW - photoW) / 2;
    const photoY = 10.5;
    doc.setDrawColor(...COLORS.roseAccent);
    doc.setLineWidth(0.6);
    doc.roundedRect(photoX - 1, photoY - 1, photoW + 2, photoH + 2, 2.5, 2.5, 'S');
    doc.addImage(portraitDataUrl, 'JPEG', photoX, photoY, photoW, photoH);
  } else {
    doc.setFillColor(...COLORS.roseAccent);
    doc.circle(sidebarW / 2, 32, 13.5, 'F');
    doc.setTextColor(...COLORS.white);
    doc.setFont('times', 'bold');
    doc.setFontSize(17);
    doc.text('CM', sidebarW / 2, 34.5, { align: 'center' });
  }

  let sY = 72;
  const sX = 7.5;
  const sMaxW = sidebarW - 15;

  const drawSidebarHeading = (label: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.roseDeep);
    doc.text(label.toUpperCase(), sX, sY);
    sY += 1.6;
    doc.setDrawColor(...COLORS.borderRose);
    doc.setLineWidth(0.35);
    doc.line(sX, sY, sX + sMaxW, sY);
    sY += 4.5;
  };

  const drawSidebarLines = (lines: string[], gapAfter = 4) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.ink);
    for (const item of lines) {
      const wrapped = doc.splitTextToSize(item, sMaxW) as string[];
      doc.text(wrapped, sX, sY);
      sY += wrapped.length * 3.5 + 1.1;
    }
    sY += gapAfter;
  };

  drawSidebarHeading('Contacto');
  drawSidebarLines([
    PROFILE.phone,
    PROFILE.email,
    PROFILE.location,
    PROFILE.drivingLicense,
    PROFILE.birthDate,
  ]);

  drawSidebarHeading('Competências Técnicas');
  drawSidebarLines(TECHNICAL_SKILLS);

  drawSidebarHeading('Perfil Pessoal');
  drawSidebarLines(PERSONAL_PROFILE);

  drawSidebarHeading('Disponibilidade');
  drawSidebarLines(PROFILE.availability);

  drawSidebarHeading('Formação Complementar em Saúde');
  drawSidebarLines(PROFILE.complementaryHealth, 1);

  doc.setFillColor(...COLORS.canvas);
  doc.rect(sidebarW, 0, pageW - sidebarW, 40, 'F');
  doc.setDrawColor(...COLORS.borderRose);
  doc.setLineWidth(0.4);
  doc.line(sidebarW, 40, pageW, 40);

  let mY = 17.5;
  doc.setFont('times', 'bold');
  doc.setFontSize(21.5);
  doc.setTextColor(...COLORS.ink);
  doc.text(PROFILE.fullName, mainX, mY);
  mY += 6.8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...COLORS.roseAccent);
  doc.text(`${PROFILE.role.toUpperCase()}  ·  ${PROFILE.location}`, mainX, mY);

  mY = 48.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.8);
  doc.setTextColor(...COLORS.roseDeep);
  doc.text('SOBRE MIM', mainX, mY);
  mY += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.6);
  doc.setTextColor(...COLORS.inkMuted);
  const summaryLines = doc.splitTextToSize(PROFILE.summary, mainW) as string[];
  doc.text(summaryLines, mainX, mY);
  mY += summaryLines.length * 4.0 + 4;

  doc.setDrawColor(...COLORS.borderRose);
  doc.setLineWidth(0.35);
  doc.line(mainX, mY, mainX + mainW, mY);
  mY += 6.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...COLORS.roseDeep);
  doc.text('EXPERIÊNCIA PROFISSIONAL', mainX, mY);
  mY += 6;

  for (const exp of EXPERIENCES) {
    doc.setFont('times', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.ink);
    doc.text(exp.role, mainX, mY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.roseAccent);
    doc.text(exp.period, mainX + mainW, mY, { align: 'right' });
    mY += 4.2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...COLORS.inkSubtle);
    doc.text(
      `${exp.organization}${exp.location?.trim() ? ` · ${exp.location}` : ''}`,
      mainX,
      mY
    );
    mY += 4.2;

    if (exp.highlights.length > 0) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.1);
      doc.setTextColor(...COLORS.inkMuted);
      for (const h of exp.highlights) {
        const lines = doc.splitTextToSize(`- ${h}`, mainW - 2) as string[];
        doc.text(lines, mainX + 1.5, mY);
        mY += lines.length * 3.6 + 0.6;
      }
      mY += 2.2;
    } else {
      mY += 2.4;
    }
  }

  mY += 1;
  doc.setDrawColor(...COLORS.borderRose);
  doc.setLineWidth(0.3);
  doc.line(mainX, mY, mainX + mainW, mY);
  mY += 5.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.roseDeep);
  doc.text('OUTROS CONTEXTOS PROFISSIONAIS', mainX, mY);
  mY += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.inkMuted);
  const othersText = OTHER_EXPERIENCES.map(
    (o) => `${o.role} — ${o.organization} (${o.period})`
  ).join('  ·  ');
  const othersLines = doc.splitTextToSize(othersText, mainW) as string[];
  doc.text(othersLines, mainX, mY);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.inkSubtle);
  doc.text('Página 1 de 2', pageW - 12, pageH - 8, { align: 'right' });

  // ==========================================
  // PAGE 2 — Formação Académica e Certificações
  // ==========================================
  doc.addPage();
  doc.setFillColor(...COLORS.white);
  doc.rect(0, 0, pageW, pageH, 'F');

  doc.setFillColor(...COLORS.darkHeader);
  doc.rect(0, 0, pageW, 19, 'F');

  doc.setFont('times', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...COLORS.white);
  doc.text(PROFILE.fullName, 14, 11.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.softPinkText);
  doc.text('Formação Académica e Certificações', pageW - 14, 11.5, { align: 'right' });

  const marginX = 14;
  const contentW = pageW - marginX * 2;
  let p2Y = 28;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...COLORS.roseDeep);
  doc.text('FORMAÇÃO ACADÉMICA E UNIVERSITÁRIA', marginX, p2Y);
  p2Y += 2;
  doc.setDrawColor(...COLORS.borderRose);
  doc.setLineWidth(0.35);
  doc.line(marginX, p2Y, marginX + contentW, p2Y);
  p2Y += 5;

  const colW = (contentW - 6) / 2;
  const rowGap = 4;

  for (let rowStart = 0; rowStart < UNIVERSITY_FORMATIONS.length; rowStart += 2) {
    const rowItems = UNIVERSITY_FORMATIONS.slice(rowStart, rowStart + 2);

    const prepared = rowItems.map((uni) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      const wrappedBullets: string[][] = [];
      if (uni.courses && uni.courses.length > 0) {
        for (const c of uni.courses) {
          wrappedBullets.push(
            doc.splitTextToSize(`- ${c.title} (${c.period})`, colW - 7) as string[]
          );
        }
      } else if (uni.subModules && uni.subModules.length > 0) {
        for (const m of uni.subModules) {
          wrappedBullets.push(
            doc.splitTextToSize(`- ${m.title} (${m.duration})`, colW - 7) as string[]
          );
        }
      }
      const totalBulletLines = wrappedBullets.reduce((acc, lines) => acc + lines.length, 0);
      const cardH =
        14.5 +
        (wrappedBullets.length > 0
          ? totalBulletLines * 3.3 + wrappedBullets.length * 0.8 + 1.5
          : 0);
      return { uni, wrappedBullets, cardH };
    });

    const rowHeight = Math.max(...prepared.map((p) => p.cardH));

    prepared.forEach(({ uni, wrappedBullets }, colIdx) => {
      const x = colIdx === 0 ? marginX : marginX + colW + 6;
      const startY = p2Y;

      doc.setFillColor(...COLORS.canvas);
      doc.setDrawColor(...COLORS.borderRose);
      doc.setLineWidth(0.3);
      doc.roundedRect(x, startY, colW, rowHeight, 2, 2, 'FD');

      let y = startY + 5;
      doc.setFont('times', 'bold');
      doc.setFontSize(10.2);
      doc.setTextColor(...COLORS.ink);
      doc.text(uni.title, x + 3.5, y);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.4);
      doc.setTextColor(...COLORS.roseAccent);
      doc.text(uni.period, x + colW - 3.5, y, { align: 'right' });
      y += 4.1;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLORS.inkMuted);
      doc.text(`${uni.institution}${uni.location?.trim() ? ` · ${uni.location}` : ''}`, x + 3.5, y);
      y += 4.8;

      if (wrappedBullets.length > 0) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.2);
        doc.setTextColor(...COLORS.ink);
        for (const lines of wrappedBullets) {
          doc.text(lines, x + 3.5, y);
          y += lines.length * 3.3 + 0.8;
        }
      }
    });

    p2Y += rowHeight + rowGap;
  }

  p2Y += 3;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...COLORS.roseDeep);
  doc.text('CERTIFICAÇÕES E FORMAÇÃO CONTÍNUA (SNQ / OFP)', marginX, p2Y);
  p2Y += 2;
  doc.setDrawColor(...COLORS.borderRose);
  doc.setLineWidth(0.35);
  doc.line(marginX, p2Y, marginX + contentW, p2Y);
  p2Y += 5;

  doc.setFillColor(...COLORS.sidebar);
  doc.rect(marginX, p2Y - 3.2, contentW, 5.4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.3);
  doc.setTextColor(...COLORS.ink);
  doc.text('Código', marginX + 2, p2Y + 0.4);
  doc.text('Designação da Formação', marginX + 21, p2Y + 0.4);
  doc.text('Duração', marginX + 137, p2Y + 0.4);
  doc.text('Data', marginX + contentW - 2, p2Y + 0.4, { align: 'right' });
  p2Y += 5.4;

  for (let i = 0; i < CERTIFICATIONS.length; i++) {
    const cert = CERTIFICATIONS[i];
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    const titleLines = doc.splitTextToSize(cert.title, 112) as string[];
    const rowH = Math.max(5.0, titleLines.length * 3.4 + 1.8);

    if (p2Y + rowH > pageH - 13) break;

    if (i % 2 === 1) {
      doc.setFillColor(253, 246, 249);
      doc.rect(marginX, p2Y - 3.2, contentW, rowH, 'F');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(...COLORS.roseAccent);
    doc.text(cert.code?.trim() || 'OFP', marginX + 2, p2Y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.ink);
    doc.text(titleLines, marginX + 21, p2Y);

    doc.setTextColor(...COLORS.inkMuted);
    doc.text(cert.duration, marginX + 137, p2Y);

    doc.setTextColor(...COLORS.ink);
    doc.text(cert.date, marginX + contentW - 2, p2Y, { align: 'right' });

    p2Y += rowH;
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.inkSubtle);
  doc.text(`${PROFILE.email} · ${PROFILE.phone} · ${PROFILE.location}`, marginX, pageH - 8);
  doc.text('Página 2 de 2', pageW - marginX, pageH - 8, { align: 'right' });

  return doc;
}

export function buildVerticalTimelinePdfDocument(): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageW = 210;
  const pageH = 297;
  const marginX = 14;
  const dateColRight = 46;
  const spineX = 52;
  const cardX = 58;
  const cardW = pageW - cardX - marginX;
  const bottomLimit = pageH - 16;

  const CATEGORY_LABELS: Record<string, string> = {
    experiencia: 'Experiência Profissional',
    academica: 'Formação Académica',
    continua: 'Formação Contínua',
  };

  const drawPageChrome = (isFirstPage: boolean) => {
    doc.setFillColor(...COLORS.canvas);
    doc.rect(0, 0, pageW, pageH, 'F');

    // Header band (no sensitive personal IDs like Cartão de Cidadão)
    const headerH = isFirstPage ? 32 : 19;
    doc.setFillColor(...COLORS.darkHeader);
    doc.rect(0, 0, pageW, headerH, 'F');

    if (isFirstPage) {
      doc.setFont('times', 'bold');
      doc.setFontSize(18);
      doc.setTextColor(...COLORS.white);
      doc.text(PROFILE.fullName, marginX, 13);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(...COLORS.softPinkText);
      doc.text(
        `CRONOGRAMA VERTICAL (2007 – 2026)  ·  ${PROFILE.role.toUpperCase()}`,
        marginX,
        20
      );

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLORS.softPinkText);
      doc.text(
        `${PROFILE.location} · ${PROFILE.phone} · ${PROFILE.email}`,
        marginX,
        26.5
      );
    } else {
      doc.setFont('times', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(...COLORS.white);
      doc.text(PROFILE.fullName, marginX, 11.5);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...COLORS.softPinkText);
      doc.text('Cronograma Vertical (2007 – 2026)', pageW - marginX, 11.5, {
        align: 'right',
      });
    }

    // Vertical timeline spine line
    const spineStartY = headerH + 6;
    doc.setDrawColor(...COLORS.borderRose);
    doc.setLineWidth(0.55);
    doc.line(spineX, spineStartY, spineX, bottomLimit);
  };

  drawPageChrome(true);
  let y = 40;

  for (let i = 0; i < VERTICAL_TIMELINE.length; i++) {
    const item = VERTICAL_TIMELINE[i];

    doc.setFont('times', 'bold');
    doc.setFontSize(10);
    const titleLines = doc.splitTextToSize(item.title, cardW - 7) as string[];

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    const subtitleLines = doc.splitTextToSize(item.subtitle, cardW - 7) as string[];

    const metaLines = item.meta?.trim()
      ? (doc.splitTextToSize(item.meta, cardW - 7) as string[])
      : [];

    const cardH =
      6.5 +
      titleLines.length * 3.9 +
      subtitleLines.length * 3.4 +
      (metaLines.length > 0 ? metaLines.length * 3.3 + 1.2 : 0) +
      3;

    if (y + cardH > bottomLimit) {
      doc.addPage();
      drawPageChrome(false);
      y = 27;
    }

    // Date label on the left of spine
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...COLORS.roseDeep);
    const dateLines = doc.splitTextToSize(item.date, 31) as string[];
    doc.text(dateLines, dateColRight, y + 5.2, { align: 'right' });

    // Node dot on vertical spine
    const nodeY = y + 4.4;
    if (item.category === 'experiencia' || item.category === 'academica') {
      doc.setFillColor(...COLORS.roseAccent);
      doc.circle(spineX, nodeY, 2.0, 'F');
      doc.setFillColor(...COLORS.white);
      doc.circle(spineX, nodeY, 0.75, 'F');
    } else {
      doc.setFillColor(...COLORS.white);
      doc.setDrawColor(...COLORS.roseAccent);
      doc.setLineWidth(0.5);
      doc.circle(spineX, nodeY, 1.6, 'FD');
    }

    // Horizontal connector tick from spine to card
    doc.setDrawColor(...COLORS.borderRose);
    doc.setLineWidth(0.35);
    doc.line(spineX + 2, nodeY, cardX, nodeY);

    // Milestone Card
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.borderRose);
    doc.setLineWidth(0.3);
    doc.roundedRect(cardX, y, cardW, cardH, 1.8, 1.8, 'FD');

    let cy = y + 4.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.7);
    doc.setTextColor(...COLORS.roseAccent);
    doc.text(CATEGORY_LABELS[item.category].toUpperCase(), cardX + 3.5, cy);
    cy += 3.8;

    doc.setFont('times', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...COLORS.ink);
    doc.text(titleLines, cardX + 3.5, cy);
    cy += titleLines.length * 3.9;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.inkMuted);
    doc.text(subtitleLines, cardX + 3.5, cy);
    cy += subtitleLines.length * 3.4;

    if (metaLines.length > 0) {
      cy += 1.0;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.3);
      doc.setTextColor(...COLORS.inkSubtle);
      doc.text(metaLines, cardX + 3.5, cy);
    }

    y += cardH + 3.2;
  }

  // Add page numbers to all pages
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.inkSubtle);
    doc.text(
      `${PROFILE.fullName} · ${PROFILE.email} · ${PROFILE.phone}`,
      marginX,
      pageH - 8
    );
    doc.text(`Página ${p} de ${totalPages}`, pageW - marginX, pageH - 8, { align: 'right' });
  }

  return doc;
}

export async function generateAndDownloadCvPdf(): Promise<void> {
  const portraitDataUrl = PROFILE.photoUrl?.trim()
    ? await loadResizedPortraitDataUrl(PROFILE.photoUrl)
    : null;
  const doc = buildCvPdfDocument(portraitDataUrl);
  const arrayBuffer = doc.output('arraybuffer');

  if (!hasPdfSignature(arrayBuffer)) {
    throw new Error('Não foi possível validar o ficheiro PDF gerado.');
  }

  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  triggerBlobDownload(blob, 'CV_Clara_Daniela_Martins_2026.pdf');
}

export async function generateAndDownloadTimelinePdf(): Promise<void> {
  const doc = buildVerticalTimelinePdfDocument();
  const arrayBuffer = doc.output('arraybuffer');

  if (!hasPdfSignature(arrayBuffer)) {
    throw new Error('Não foi possível validar o ficheiro PDF do cronograma.');
  }

  const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
  triggerBlobDownload(blob, 'Cronograma_Vertical_Clara_Martins.pdf');
}
