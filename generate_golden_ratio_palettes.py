import colorsys
import json

def hsl_to_hex(h, s, l):
    """Convert HSL to hex color"""
    r, g, b = colorsys.hls_to_rgb(h / 360, l / 100, s / 100)
    return '#{:02x}{:02x}{:02x}'.format(int(r * 255), int(g * 255), int(b * 255))

def generate_golden_ratio_palette(base_hue, base_sat, base_light, name):
    """
    Generate a 3-color palette using golden ratio formula:
    1. Main color (base)
    2. Accent color (rotate hue by 137.5°)
    3. Neutral color (desaturate main by 60%)
    """
    # Main color
    main_hex = hsl_to_hex(base_hue, base_sat, base_light)
    
    # Accent color: rotate hue by 137.5° (golden angle)
    accent_hue = (base_hue + 137.5) % 360
    accent_hex = hsl_to_hex(accent_hue, base_sat, base_light)
    
    # Neutral: desaturate main by 60%
    neutral_sat = base_sat * 0.4  # 60% desaturation = 40% remaining
    neutral_hex = hsl_to_hex(base_hue, neutral_sat, base_light)
    
    return {
        "name": name,
        "main": {
            "hex": main_hex,
            "hsl": f"hsl({base_hue:.1f}, {base_sat:.1f}%, {base_light:.1f}%)"
        },
        "accent": {
            "hex": accent_hex,
            "hsl": f"hsl({accent_hue:.1f}, {base_sat:.1f}%, {base_light:.1f}%)"
        },
        "neutral": {
            "hex": neutral_hex,
            "hsl": f"hsl({base_hue:.1f}, {neutral_sat:.1f}%, {base_light:.1f}%)"
        }
    }

# Generate 8 palettes
palettes = [
    generate_golden_ratio_palette(220, 75, 55, "Ocean Blue"),      # Blue
    generate_golden_ratio_palette(270, 70, 60, "Royal Purple"),    # Purple
    generate_golden_ratio_palette(345, 65, 45, "Deep Burgundy"),   # Burgundy
    generate_golden_ratio_palette(150, 60, 50, "Forest Green"),    # Green
    generate_golden_ratio_palette(25, 85, 60, "Vibrant Orange"),   # Orange
    generate_golden_ratio_palette(195, 70, 55, "Sky Cyan"),        # Cyan
    generate_golden_ratio_palette(320, 60, 55, "Rose Pink"),       # Pink (muted, not bright)
    generate_golden_ratio_palette(50, 70, 55, "Golden Lime"),      # Lime/Yellow-green
]

# Print formatted output
print("=" * 80)
print("GOLDEN RATIO COLOR PALETTES")
print("Formula: Main → Accent (+137.5° hue) → Neutral (-60% saturation)")
print("=" * 80)
print()

for i, palette in enumerate(palettes, 1):
    print(f"{i}. {palette['name']}")
    print(f"   Main:    {palette['main']['hex']:8} {palette['main']['hsl']}")
    print(f"   Accent:  {palette['accent']['hex']:8} {palette['accent']['hsl']}")
    print(f"   Neutral: {palette['neutral']['hex']:8} {palette['neutral']['hsl']}")
    print()

# Save to JSON
with open('/home/ubuntu/theme-refactor-studio/golden-ratio-palettes.json', 'w') as f:
    json.dump(palettes, f, indent=2)

print("Saved to: golden-ratio-palettes.json")
