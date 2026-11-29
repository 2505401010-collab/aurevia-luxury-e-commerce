export const getEngravingSpecs = async (req, res) => {
  res.json({
    success: true,
    atelier: "Geneva Bespoke Horology Inscription Workshop",
    precision: "0.02 mm Vector Diamond-Drag & Fiber Laser",
    leadTime: "48-Hour Dedicated Atelier Dispatch",
    maxCharacters: 16,
    fee: 1500,
    typographyStyles: [
      { name: "Roman Serif", value: "Playfair Display", description: "Classic editorial high-contrast serif" },
      { name: "Classic Architectural", value: "Cinzel", description: "Monumental Roman capitals inspired by Swiss horology" },
      { name: "Modern Minimalist", value: "Inter", description: "Crisp Swiss geometric sans-serif" }
    ],
    placements: [
      { name: "Collar Ring", description: "Circumferential etching on 24k gold cap collar" },
      { name: "Base Horizon", description: "Subtle hairline inscription along vessel bottom" },
      { name: "Vertical Flank", description: "Architectural vertical monogram down vessel spine" }
    ],
    finishes: [
      { name: "24K Champagne Gold", description: "Pure molecular gold foil infill" },
      { name: "Subtle Silver", description: "Brushed rhodium metallic highlight" },
      { name: "Obsidian Deboss", description: "Matte tone-on-tone shadow engraving" }
    ]
  });
};

export const previewEngraving = async (req, res) => {
  const { text, font, placement, finish } = req.body;

  if (!text || text.trim() === '') {
    return res.status(400).json({ success: false, message: 'Please provide inscription characters' });
  }

  if (text.length > 16) {
    return res.status(400).json({ success: false, message: 'Maximum 16 characters permitted for micro-engraving' });
  }

  res.json({
    success: true,
    preview: {
      text: text.trim().toUpperCase(),
      font: font || 'Playfair Display',
      placement: placement || 'Collar Ring',
      finish: finish || '24K Champagne Gold',
      fee: 1500,
      verified: true
    }
  });
};
