export function render(firstArgument, secondArgument, thirdArgument) {
if (firstArgument) {
return {items: [firstArgument, secondArgument, thirdArgument], text: tag`first line
  raw line ${firstArgument + secondArgument}
last line`};
}
return draw(firstArgument, secondArgument, thirdArgument);
}
export const inlineTemplate = `</script><!---->`;
export const escapedTemplate = `\é`;
export const rawTemplate = String.raw`</script>`;
