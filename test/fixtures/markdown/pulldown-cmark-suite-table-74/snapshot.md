## tokenizes: tokens

```
enter:list-ordered[0,92] enter:list-item[0,16] enter:list-item-prefix[1,3] enter:list-item-value[1,2] exit:list-item-value[1,2] enter:list-item-marker[2,3] exit:list-item-marker[2,3] exit:list-item-prefix[1,3] enter:chunk-text[4,15] enter:data[4,15] exit:data[4,15] exit:chunk-text[4,15] exit:list-item[0,16] enter:list-item[16,92] enter:list-item-prefix[17,19] enter:list-item-value[17,18] exit:list-item-value[17,18] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[17,19] enter:chunk-text[20,32] enter:data[20,32] exit:data[20,32] exit:chunk-text[20,32] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:chunk-text[38,49] enter:data[38,49] exit:data[38,49] exit:chunk-text[38,49] enter:chunk-text[54,57] enter:data[54,57] exit:data[54,57] exit:chunk-text[54,57] enter:chunk-text[62,74] enter:data[62,74] exit:data[62,74] exit:chunk-text[62,74] enter:chunk-text[79,91] enter:data[79,91] exit:data[79,91] exit:chunk-text[79,91] exit:list-item[16,92] exit:list-ordered[0,92] end=92
```

## parses: tree

```
Root[0,92]
  children: List[0,92] value=1 ordered
    children[0]: ListItem[0,16]
      children: Paragraph[4,16]
        children: Text[4,15] value="First entry"
    children[1]: ListItem[16,92] spread
      children[0]: Paragraph[20,33]
        children: Text[20,32] value="Second entry"
      children[1]: Paragraph[38,92]
        children[0]: Text[38,49] value="Col 1|Col 2"
        children[1]: Text[49,50] value="\n"
        children[2]: Text[54,57] value="-|-"
        children[3]: Text[57,58] value="\n"
        children[4]: Text[62,74] value="Row 1|Part 2"
        children[5]: Text[74,75] value="\n"
        children[6]: Text[79,91] value="Row 2|Part 2"
```

## prints {"mode":"beautify"}: code

```
1. First entry
2. Second entry
   
   Col 1|Col 2
   -|-
   Row 1|Part 2
   Row 2|Part 2
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
1. First entry
2. Second entry
   
   | Col 1 | Col 2 |
   | --- | --- |
   | Row 1 | Part 2 |
   | Row 2 | Part 2 |
```

## prints {"mode":"copy"}: code

```
 1. First entry
 2. Second entry

    Col 1|Col 2
    -|-
    Row 1|Part 2
    Row 2|Part 2

```
