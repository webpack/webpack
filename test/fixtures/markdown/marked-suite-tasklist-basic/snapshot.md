## tokenizes: tokens

```
enter:atx-heading[0,8] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,7] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:atx-heading-text[2,7] exit:atx-heading[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:list-unordered[9,20] enter:list-item[9,20] enter:list-item-prefix[9,10] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[9,10] enter:chunk-text[11,19] enter:data[11,19] exit:data[11,19] exit:chunk-text[11,19] exit:list-item[9,20] exit:list-unordered[9,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:atx-heading[21,29] enter:atx-heading-sequence[21,22] exit:atx-heading-sequence[21,22] enter:atx-heading-text[23,28] enter:chunk-text[23,28] enter:data[23,28] exit:data[23,28] exit:chunk-text[23,28] exit:atx-heading-text[23,28] exit:atx-heading[21,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:list-unordered[30,57] enter:list-item[30,43] enter:list-item-prefix[30,31] enter:list-item-marker[30,31] exit:list-item-marker[30,31] exit:list-item-prefix[30,31] enter:chunk-text[32,42] enter:data[32,42] exit:data[32,42] exit:chunk-text[32,42] exit:list-item[30,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:list-item[44,57] enter:list-item-prefix[44,45] enter:list-item-marker[44,45] exit:list-item-marker[44,45] exit:list-item-prefix[44,45] enter:chunk-text[46,56] enter:data[46,56] exit:data[46,56] exit:chunk-text[46,56] exit:list-item[44,57] exit:list-unordered[30,57] end=57
```

## parses: tree

```
Root[0,57]
  children[0]: Heading[0,8] value=1
    children: Text[2,7] value="tight"
  children[1]: List[9,20]
    children: ListItem[9,20]
      children: Paragraph[11,20]
        children: Text[11,19] value="[ ] item"
  children[2]: Heading[21,29] value=1
    children: Text[23,28] value="loose"
  children[3]: List[30,57] spread
    children[0]: ListItem[30,43]
      children: Paragraph[32,43]
        children: Text[32,42] value="[ ] item 1"
    children[1]: ListItem[44,57]
      children: Paragraph[46,57]
        children: Text[46,56] value="[ ] item 2"
```

## prints {"mode":"beautify"}: code

```
# tight

- [ ] item

# loose

- [ ] item 1

- [ ] item 2
```

## prints {"mode":"copy"}: code

```
# tight

- [ ] item

# loose

- [ ] item 1

- [ ] item 2

```
