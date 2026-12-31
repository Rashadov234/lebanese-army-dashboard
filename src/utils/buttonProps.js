/** Makes an SVG element behave like a button for mouse and keyboard. */
export function buttonProps(onPress) {
  return {
    role: 'button',
    onClick: onPress,
    onKeyDown: (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onPress(event);
      }
    },
  };
}
