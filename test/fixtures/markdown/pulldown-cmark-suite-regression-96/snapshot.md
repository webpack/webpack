## tokenizes: tokens

```
enter:html-flow[0,14] exit:html-flow[0,14] enter:list-unordered[14,91] enter:list-item[14,51] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] enter:chunk-text[16,32] enter:strong[16,23] enter:attention-sequence[16,18] exit:attention-sequence[16,18] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] enter:attention-sequence[21,23] exit:attention-sequence[21,23] exit:strong[16,23] enter:data[23,32] exit:data[23,32] exit:chunk-text[16,32] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:chunk-text[36,50] enter:data[36,50] exit:data[36,50] exit:chunk-text[36,50] exit:list-item[14,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:list-item[52,91] enter:list-item-prefix[52,53] enter:list-item-marker[52,53] exit:list-item-marker[52,53] exit:list-item-prefix[52,53] enter:chunk-text[54,72] enter:strong[54,61] enter:attention-sequence[54,56] exit:attention-sequence[54,56] enter:chunk-text[56,59] enter:data[56,59] exit:data[56,59] exit:chunk-text[56,59] enter:attention-sequence[59,61] exit:attention-sequence[59,61] exit:strong[54,61] enter:data[61,72] exit:data[61,72] exit:chunk-text[54,72] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:chunk-text[76,90] enter:data[76,90] exit:data[76,90] exit:chunk-text[76,90] exit:list-item[52,91] exit:list-unordered[14,91] end=91
```

## parses: tree

```
Root[0,91]
  children[0]: Html[0,14] value="<!-- <dl> -->\n"
  children[1]: List[14,91] spread
    children[0]: ListItem[14,51] spread
      children[0]: Paragraph[16,33]
        children[0]: Strong[16,23]
          children: Text[18,21] value="foo"
        children[1]: Text[23,32] value=" (u8, u8)"
      children[1]: Paragraph[36,51]
        children: Text[36,50] value="make something"
    children[1]: ListItem[52,91] spread
      children[0]: Paragraph[54,73]
        children[0]: Strong[54,61]
          children: Text[56,59] value="bar"
        children[1]: Text[61,72] value=" (u16, u16)"
      children[1]: Paragraph[76,91]
        children: Text[76,90] value="make something"
```

## prints {"mode":"beautify"}: code

```
<!-- <dl> -->

- **foo** (u8, u8)
  
  make something

- **bar** (u16, u16)
  
  make something

```

## prints {"mode":"copy"}: code

```
<!-- <dl> -->
- **foo** (u8, u8)

  make something

- **bar** (u16, u16)

  make something

```
