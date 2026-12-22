## tokenizes: tokens

```
enter:list-unordered[0,4] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] exit:list-unordered[0,4] enter:paragraph[4,20] enter:chunk-text[4,19] enter:data[4,19] exit:data[4,19] exit:chunk-text[4,19] exit:paragraph[4,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:list-ordered[21,27] enter:list-item[21,27] enter:list-item-prefix[21,23] enter:list-item-value[21,22] exit:list-item-value[21,22] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[21,23] enter:chunk-text[24,26] enter:data[24,26] exit:data[24,26] exit:chunk-text[24,26] exit:list-item[21,27] exit:list-ordered[21,27] enter:paragraph[27,43] enter:chunk-text[27,42] enter:data[27,42] exit:data[27,42] exit:chunk-text[27,42] exit:paragraph[27,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:list-unordered[44,49] enter:list-item[44,49] enter:list-item-prefix[44,45] enter:list-item-marker[44,45] exit:list-item-marker[44,45] exit:list-item-prefix[44,45] enter:chunk-text[46,48] enter:data[46,48] exit:data[46,48] exit:chunk-text[46,48] exit:list-item[44,49] exit:list-unordered[44,49] enter:paragraph[49,65] enter:chunk-text[49,64] enter:data[49,64] exit:data[49,64] exit:chunk-text[49,64] exit:paragraph[49,65] enter:line-ending-blank[65,66] exit:line-ending-blank[65,66] enter:list-unordered[66,71] enter:list-item[66,71] enter:list-item-prefix[66,67] enter:list-item-marker[66,67] exit:list-item-marker[66,67] exit:list-item-prefix[66,67] enter:chunk-text[68,70] enter:data[68,70] exit:data[68,70] exit:chunk-text[68,70] exit:list-item[66,71] exit:list-unordered[66,71] enter:paragraph[71,87] enter:chunk-text[71,86] enter:data[71,86] exit:data[71,86] exit:chunk-text[71,86] exit:paragraph[71,87] enter:line-ending-blank[87,88] exit:line-ending-blank[87,88] enter:list-unordered[88,102] enter:list-item[88,102] enter:list-item-prefix[88,89] enter:list-item-marker[88,89] exit:list-item-marker[88,89] exit:list-item-prefix[88,89] enter:chunk-text[90,101] enter:data[90,101] exit:data[90,101] exit:chunk-text[90,101] exit:list-item[88,102] exit:list-unordered[88,102] enter:paragraph[102,118] enter:chunk-text[102,117] enter:data[102,117] exit:data[102,117] exit:chunk-text[102,117] exit:paragraph[102,118] enter:line-ending-blank[118,119] exit:line-ending-blank[118,119] enter:list-unordered[119,127] enter:list-item[119,127] enter:list-item-prefix[119,120] enter:list-item-marker[119,120] exit:list-item-marker[119,120] exit:list-item-prefix[119,120] enter:chunk-text[121,126] enter:data[121,123] exit:data[121,123] enter:data[123,126] exit:data[123,126] exit:chunk-text[121,126] exit:list-item[119,127] exit:list-unordered[119,127] enter:paragraph[127,143] enter:chunk-text[127,142] enter:data[127,142] exit:data[127,142] exit:chunk-text[127,142] exit:paragraph[127,143] enter:line-ending-blank[143,144] exit:line-ending-blank[143,144] enter:list-unordered[144,152] enter:list-item[144,152] enter:list-item-prefix[144,145] enter:list-item-marker[144,145] exit:list-item-marker[144,145] exit:list-item-prefix[144,145] enter:chunk-text[146,151] enter:data[146,151] exit:data[146,151] exit:chunk-text[146,151] exit:list-item[144,152] exit:list-unordered[144,152] enter:paragraph[152,168] enter:chunk-text[152,167] enter:data[152,167] exit:data[152,167] exit:chunk-text[152,167] exit:paragraph[152,168] enter:line-ending-blank[168,169] exit:line-ending-blank[168,169] enter:list-unordered[169,182] enter:list-item[169,182] enter:list-item-prefix[169,170] enter:list-item-marker[169,170] exit:list-item-marker[169,170] exit:list-item-prefix[169,170] enter:chunk-text[171,181] enter:data[171,181] exit:data[171,181] exit:chunk-text[171,181] exit:list-item[169,182] exit:list-unordered[169,182] enter:paragraph[182,198] enter:chunk-text[182,197] enter:data[182,197] exit:data[182,197] exit:chunk-text[182,197] exit:paragraph[182,198] enter:line-ending-blank[198,199] exit:line-ending-blank[198,199] enter:list-unordered[199,208] enter:list-item[199,208] enter:list-item-prefix[199,200] enter:list-item-marker[199,200] exit:list-item-marker[199,200] exit:list-item-prefix[199,200] enter:chunk-text[201,207] enter:data[201,207] exit:data[201,207] exit:chunk-text[201,207] exit:list-item[199,208] exit:list-unordered[199,208] enter:paragraph[208,227] enter:chunk-text[208,226] enter:data[208,226] exit:data[208,226] exit:chunk-text[208,226] exit:paragraph[208,227] end=227
```

## parses: tree

```
Root[0,227]
  children[0]: List[0,4]
    children: ListItem[0,4]
      children: List[2,4]
        children: ListItem[2,4]
  children[1]: Paragraph[4,20]
    children: Text[4,19] value="not in the list"
  children[2]: List[21,27] value=1 ordered
    children: ListItem[21,27]
      children: List[24,27]
        children: ListItem[24,27]
  children[3]: Paragraph[27,43]
    children: Text[27,42] value="not in the list"
  children[4]: List[44,49]
    children: ListItem[44,49]
      children: List[46,49] value=1 ordered
        children: ListItem[46,49]
  children[5]: Paragraph[49,65]
    children: Text[49,64] value="not in the list"
  children[6]: List[66,71]
    children: ListItem[66,71]
      children: Blockquote[68,71]
  children[7]: Paragraph[71,87]
    children: Text[71,86] value="not in the list"
  children[8]: List[88,102]
    children: ListItem[88,102]
      children: List[90,102]
        children: ListItem[90,102]
          children: Heading[92,102] value=1
            children: Text[94,101] value="heading"
  children[9]: Paragraph[102,118]
    children: Text[102,117] value="not in the list"
  children[10]: List[119,127]
    children: ListItem[119,127]
      children: List[121,127]
        children: ListItem[121,127]
          children: Code[123,127]
  children[11]: Paragraph[127,143]
    children: Text[127,142] value="not in the list"
  children[12]: List[144,152]
    children: ListItem[144,152]
      children: List[146,152]
        children: ListItem[146,152]
          children: ThematicBreak[148,152]
  children[13]: Paragraph[152,168]
    children: Text[152,167] value="not in the list"
  children[14]: List[169,182]
    children: ListItem[169,182]
      children: List[171,182]
        children: ListItem[171,182]
          children: Code[173,182] value="code\n" indented
  children[15]: Paragraph[182,198]
    children: Text[182,197] value="not in the list"
  children[16]: List[199,227]
    children: ListItem[199,227]
      children: List[201,227]
        children: ListItem[201,227]
          children: Paragraph[203,227]
            children[0]: Text[203,207] value="item"
            children[1]: Text[207,208] value="\n"
            children[2]: Text[208,226] value="in the nested item"
```

## prints {"mode":"beautify"}: code

````
- - 

not in the list

1. - 

not in the list

- 1. 

not in the list

- >

not in the list

- - # heading

not in the list

- - ```
    ```

not in the list

- - ***

not in the list

- -     code

not in the list

- - item
    in the nested item
````

## prints {"mode":"copy"}: code

````
- -
not in the list

1. - 
not in the list

- 1.
not in the list

- > 
not in the list

- - # heading
not in the list

- - ```
not in the list

- - ***
not in the list

- -     code
not in the list

- - item
in the nested item

````
