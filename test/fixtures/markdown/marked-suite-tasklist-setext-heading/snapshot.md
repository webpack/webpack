## tokenizes: tokens

```
enter:atx-heading[0,8] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,7] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:atx-heading-text[2,7] exit:atx-heading[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:list-unordered[9,27] enter:list-item[9,27] enter:list-item-prefix[9,10] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[9,10] enter:chunk-text[11,20] enter:data[11,20] exit:data[11,20] exit:chunk-text[11,20] enter:chunk-text[23,26] enter:data[23,26] exit:data[23,26] exit:chunk-text[23,26] exit:list-item[9,27] exit:list-unordered[9,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:atx-heading[28,40] enter:atx-heading-sequence[28,29] exit:atx-heading-sequence[28,29] enter:atx-heading-text[30,39] enter:chunk-text[30,39] enter:data[30,39] exit:data[30,39] exit:chunk-text[30,39] exit:atx-heading-text[30,39] exit:atx-heading[28,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:list-unordered[41,59] enter:list-item[41,59] enter:list-item-prefix[41,42] enter:list-item-marker[41,42] exit:list-item-marker[41,42] exit:list-item-prefix[41,42] enter:chunk-text[43,52] enter:data[43,52] exit:data[43,52] exit:chunk-text[43,52] enter:chunk-text[55,58] enter:data[55,58] exit:data[55,58] exit:chunk-text[55,58] exit:list-item[41,59] exit:list-unordered[41,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:atx-heading[60,68] enter:atx-heading-sequence[60,61] exit:atx-heading-sequence[60,61] enter:atx-heading-text[62,67] enter:chunk-text[62,67] enter:data[62,67] exit:data[62,67] exit:chunk-text[62,67] exit:atx-heading-text[62,67] exit:atx-heading[60,68] enter:line-ending-blank[68,69] exit:line-ending-blank[68,69] enter:list-unordered[69,104] enter:list-item[69,95] enter:list-item-prefix[69,70] enter:list-item-marker[69,70] exit:list-item-marker[69,70] exit:list-item-prefix[69,70] enter:chunk-text[71,80] enter:data[71,80] exit:data[71,80] exit:chunk-text[71,80] enter:chunk-text[83,86] enter:data[83,86] exit:data[83,86] exit:chunk-text[83,86] enter:line-ending-blank[87,88] exit:line-ending-blank[87,88] enter:chunk-text[90,94] enter:data[90,94] exit:data[90,94] exit:chunk-text[90,94] exit:list-item[69,95] enter:list-item[95,104] enter:list-item-prefix[95,96] enter:list-item-marker[95,96] exit:list-item-marker[95,96] exit:list-item-prefix[95,96] enter:chunk-text[97,103] enter:data[97,103] exit:data[97,103] exit:chunk-text[97,103] exit:list-item[95,104] exit:list-unordered[69,104] end=104
```

## parses: tree

```
Root[0,104]
  children[0]: Heading[0,8] value=1
    children: Text[2,7] value="tight"
  children[1]: List[9,27]
    children: ListItem[9,27]
      children: Heading[11,27] value=2 setext
        children: Text[11,20] value="[x] title"
  children[2]: Heading[28,40] value=1
    children: Text[30,39] value="unchecked"
  children[3]: List[41,59]
    children: ListItem[41,59]
      children: Heading[43,59] value=2 setext
        children: Text[43,52] value="[ ] title"
  children[4]: Heading[60,68] value=1
    children: Text[62,67] value="loose"
  children[5]: List[69,104]
    children[0]: ListItem[69,95] spread
      children[0]: Heading[71,87] value=2 setext
        children: Text[71,80] value="[x] title"
      children[1]: Paragraph[90,95]
        children: Text[90,94] value="body"
    children[1]: ListItem[95,104]
      children: Paragraph[97,104]
        children: Text[97,103] value="second"
```

## prints {"mode":"beautify"}: code

```
# tight

- [x] title
  ---

# unchecked

- [ ] title
  ---

# loose

- [x] title
  ---
  
  body
- second
```

## prints {"mode":"copy"}: code

```
# tight

- [x] title
  ---

# unchecked

- [ ] title
  ---

# loose

- [x] title
  ---

  body
- second

```
