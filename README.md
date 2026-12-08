# Add to Cart Button UI Upgrade

Runnable recreation of the supplied **ADD TO CART BUTTON UI UPGRADE** video.

## UI included
1. **Basic Add to Cart Button**
   - Blue button with cart icon and “Add to Cart” label.
   - Click changes it to green, hides the cart icon and displays a checkmark with “Added to Cart”.

2. **Premium Add to Cart Button**
   - Purple-to-blue gradient button.
   - Cart icon on the left, Add to Cart label in the center and arrow on the right.
   - Click transitions to a green success state with a circular check, “Added to Cart” label, cart icon on the right and small sparkle animation.

## Interaction
- Click either button to add the item (visual demo state).
- Click again to reset to the original Add to Cart state.
- Buttons include accessible labels and focus outlines.

## Run locally
No dependencies or build step required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Structure
```text
add-to-cart-button-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Source fidelity
The video clearly shows the basic button switching from blue “Add to Cart” to green “Added to Cart”, and the premium gradient button transitioning to a green success state with a check icon, label and cart icon. The visible code panels are too small for reliable verbatim transcription. This project recreates the visible states and animation as a complete runnable implementation, not a byte-for-byte copy of the original source.
