## tokenizes: tokens

```
enter:list-ordered[0,43] enter:list-item[0,28] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,27] enter:data[3,27] exit:data[3,27] exit:chunk-text[3,27] exit:list-item[0,28] enter:list-item[28,43] enter:list-item-prefix[28,30] enter:list-item-value[28,29] exit:list-item-value[28,29] enter:list-item-marker[29,30] exit:list-item-marker[29,30] exit:list-item-prefix[28,30] enter:chunk-text[31,42] enter:data[31,42] exit:data[31,42] exit:chunk-text[31,42] exit:list-item[28,43] exit:list-ordered[0,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:list-unordered[44,180] enter:list-item[44,86] enter:list-item-prefix[44,45] enter:list-item-marker[44,45] exit:list-item-marker[44,45] exit:list-item-prefix[44,45] enter:chunk-text[46,85] enter:data[46,85] exit:data[46,85] exit:chunk-text[46,85] exit:list-item[44,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:list-item[87,120] enter:list-item-prefix[87,88] enter:list-item-marker[87,88] exit:list-item-marker[87,88] exit:list-item-prefix[87,88] enter:chunk-text[89,119] enter:data[89,119] exit:data[89,119] exit:chunk-text[89,119] exit:list-item[87,120] enter:line-ending-blank[120,121] exit:line-ending-blank[120,121] enter:list-item[121,139] enter:list-item-prefix[121,122] enter:list-item-marker[121,122] exit:list-item-marker[121,122] exit:list-item-prefix[121,122] enter:chunk-text[123,138] enter:data[123,138] exit:data[123,138] exit:chunk-text[123,138] exit:list-item[121,139] enter:list-item[139,162] enter:list-item-prefix[139,140] enter:list-item-marker[139,140] exit:list-item-marker[139,140] exit:list-item-prefix[139,140] enter:chunk-text[141,161] enter:data[141,161] exit:data[141,161] exit:chunk-text[141,161] exit:list-item[139,162] enter:list-item[162,180] enter:list-item-prefix[162,163] enter:list-item-marker[162,163] exit:list-item-marker[162,163] exit:list-item-prefix[162,163] enter:chunk-text[164,179] enter:data[164,179] exit:data[164,179] exit:chunk-text[164,179] exit:list-item[162,180] exit:list-unordered[44,180] end=180
```

## parses: tree

```
Root[0,180]
  children[0]: List[0,43] value=1 ordered
    children[0]: ListItem[0,28]
      children: Paragraph[3,28]
        children: Text[3,27] value="[\t] Unchecked with a tab"
    children[1]: ListItem[28,43]
      children: Paragraph[31,43]
        children: Text[31,42] value="[x] Checked"
  children[1]: List[44,180] spread
    children[0]: ListItem[44,86]
      children: Paragraph[46,86]
        children: Text[46,85] value="[ ] Unchecked with a non-breaking space"
    children[1]: ListItem[87,120]
      children: Paragraph[89,120]
        children: Text[89,119] value="[\f] Unchecked with a form feed"
    children[2]: ListItem[121,139]
      children: Paragraph[123,139]
        children: Text[123,138] value="[  ] Two spaces"
    children[3]: ListItem[139,162]
      children: Paragraph[141,162]
        children: Text[141,161] value="[​] Zero-width space"
    children[4]: ListItem[162,180]
      children: Paragraph[164,180]
        children: Text[164,179] value="[\t]No separator"
```

## prints {"mode":"beautify"}: code

```
1. [	] Unchecked with a tab
2. [x] Checked

- [ ] Unchecked with a non-breaking space

- [\f] Unchecked with a form feed

- [  ] Two spaces

- [​] Zero-width space

- [	]No separator
```

## prints {"mode":"copy"}: code

```
1. [	] Unchecked with a tab
2. [x] Checked

- [ ] Unchecked with a non-breaking space

- [\f] Unchecked with a form feed

- [  ] Two spaces
- [​] Zero-width space
- [	]No separator

```
