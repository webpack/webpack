## tokenizes: tokens

```
enter:atx-heading[0,10] enter:atx-heading-sequence[0,3] exit:atx-heading-sequence[0,3] enter:atx-heading-text[4,9] enter:chunk-text[4,9] enter:data[4,9] exit:data[4,9] exit:chunk-text[4,9] exit:atx-heading-text[4,9] exit:atx-heading[0,10] enter:list-unordered[10,60] enter:list-item[10,60] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,21] enter:data[12,21] exit:data[12,21] exit:chunk-text[12,21] enter:list-unordered[24,60] enter:list-item[24,60] enter:list-item-prefix[24,25] enter:list-item-marker[24,25] exit:list-item-marker[24,25] exit:list-item-prefix[24,25] enter:chunk-text[26,42] enter:data[26,42] exit:data[26,42] exit:chunk-text[26,42] enter:chunk-text[47,59] enter:data[47,59] exit:data[47,59] exit:chunk-text[47,59] exit:list-item[24,60] exit:list-unordered[24,60] exit:list-item[10,60] exit:list-unordered[10,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:atx-heading[61,73] enter:atx-heading-sequence[61,64] exit:atx-heading-sequence[61,64] enter:atx-heading-text[65,72] enter:chunk-text[65,72] enter:data[65,72] exit:data[65,72] exit:chunk-text[65,72] exit:atx-heading-text[65,72] exit:atx-heading[61,73] enter:list-unordered[73,121] enter:list-item[73,121] enter:list-item-prefix[73,74] enter:list-item-marker[73,74] exit:list-item-marker[73,74] exit:list-item-prefix[73,74] enter:chunk-text[75,84] enter:data[75,84] exit:data[75,84] exit:chunk-text[75,84] enter:list-unordered[87,106] enter:list-item[87,106] enter:list-item-prefix[87,88] enter:list-item-marker[87,88] exit:list-item-marker[87,88] exit:list-item-prefix[87,88] enter:chunk-text[89,105] enter:data[89,105] exit:data[89,105] exit:chunk-text[89,105] exit:list-item[87,106] exit:list-unordered[87,106] enter:chunk-text[108,120] enter:data[108,120] exit:data[108,120] exit:chunk-text[108,120] exit:list-item[73,121] exit:list-unordered[73,121] enter:line-ending-blank[121,122] exit:line-ending-blank[121,122] enter:atx-heading[122,139] enter:atx-heading-sequence[122,125] exit:atx-heading-sequence[122,125] enter:atx-heading-text[126,138] enter:chunk-text[126,138] enter:data[126,138] exit:data[126,138] exit:chunk-text[126,138] exit:atx-heading-text[126,138] exit:atx-heading[122,139] enter:list-unordered[139,172] enter:list-item[139,172] enter:list-item-prefix[139,140] enter:list-item-marker[139,140] exit:list-item-marker[139,140] exit:list-item-prefix[139,140] enter:chunk-text[141,150] enter:data[141,150] exit:data[141,150] exit:chunk-text[141,150] enter:list-unordered[153,172] enter:list-item[153,172] enter:list-item-prefix[153,154] enter:list-item-marker[153,154] exit:list-item-marker[153,154] exit:list-item-prefix[153,154] enter:chunk-text[155,171] enter:data[155,171] exit:data[155,171] exit:chunk-text[155,171] exit:list-item[153,172] exit:list-unordered[153,172] exit:list-item[139,172] exit:list-unordered[139,172] enter:block-quote[172,186] enter:block-quote-prefix[172,174] exit:block-quote-prefix[172,174] enter:chunk-text[174,185] enter:data[174,185] exit:data[174,185] exit:chunk-text[174,185] exit:block-quote[172,186] end=186
```

## parses: tree

```
Root[0,186]
  children[0]: Heading[0,10] value=3
    children: Text[4,9] value="Child"
  children[1]: List[10,60]
    children: ListItem[10,60]
      children[0]: Paragraph[12,22]
        children: Text[12,21] value="list item"
      children[1]: List[24,60]
        children: ListItem[24,60]
          children[0]: Paragraph[26,43]
            children: Text[26,42] value="nested list item"
          children[1]: Blockquote[47,60]
            children: Paragraph[49,60]
              children: Text[49,59] value="quoteblock"
  children[2]: Heading[61,73] value=3
    children: Text[65,72] value="Sibling"
  children[3]: List[73,121]
    children: ListItem[73,121]
      children[0]: Paragraph[75,85]
        children: Text[75,84] value="list item"
      children[1]: List[87,106]
        children: ListItem[87,106]
          children: Paragraph[89,106]
            children: Text[89,105] value="nested list item"
      children[2]: Blockquote[108,121]
        children: Paragraph[110,121]
          children: Text[110,120] value="quoteblock"
  children[4]: Heading[122,139] value=3
    children: Text[126,138] value="Parent level"
  children[5]: List[139,172]
    children: ListItem[139,172]
      children[0]: Paragraph[141,151]
        children: Text[141,150] value="list item"
      children[1]: List[153,172]
        children: ListItem[153,172]
          children: Paragraph[155,172]
            children: Text[155,171] value="nested list item"
  children[6]: Blockquote[172,186]
    children: Paragraph[174,186]
      children: Text[174,185] value="quote block"
```

## prints {"mode":"beautify"}: code

```
### Child

- list item
  - nested list item
    > quoteblock

### Sibling

- list item
  - nested list item
  > quoteblock

### Parent level

- list item
  - nested list item

> quote block
```

## prints {"mode":"copy"}: code

```
### Child
- list item
  - nested list item
    > quoteblock

### Sibling
- list item
  - nested list item
  > quoteblock

### Parent level
- list item
  - nested list item
> quote block

```
