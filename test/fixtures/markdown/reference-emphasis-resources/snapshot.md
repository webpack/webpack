## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:emphasis[0,17] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,16] enter:label-image[1,16] enter:label-marker[1,2] exit:label-marker[1,2] enter:label-link[2,5] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,4] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] exit:label-text[3,4] enter:label-marker[4,5] exit:label-marker[4,5] exit:label-link[2,5] enter:resource[5,16] enter:resource-destination[6,9] exit:resource-destination[6,9] enter:resource-title[11,14] exit:resource-title[11,14] exit:resource[5,16] exit:label-image[1,16] exit:chunk-text[1,16] enter:attention-sequence[16,17] exit:attention-sequence[16,17] exit:emphasis[0,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,29] enter:chunk-text[19,28] enter:emphasis[19,26] enter:attention-sequence[19,20] exit:attention-sequence[19,20] enter:chunk-text[20,25] enter:data[20,25] exit:data[20,25] exit:chunk-text[20,25] enter:attention-sequence[25,26] exit:attention-sequence[25,26] exit:emphasis[19,26] enter:data[26,28] exit:data[26,28] exit:chunk-text[19,28] exit:paragraph[19,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:paragraph[30,46] enter:chunk-text[30,45] enter:emphasis[30,45] enter:attention-sequence[30,31] exit:attention-sequence[30,31] enter:chunk-text[31,44] enter:strong[31,44] enter:attention-sequence[31,33] exit:attention-sequence[31,33] enter:chunk-text[33,42] enter:link[33,42] enter:label-link[33,36] enter:label-marker[33,34] exit:label-marker[33,34] enter:label-text[34,35] enter:chunk-text[34,35] enter:data[34,35] exit:data[34,35] exit:chunk-text[34,35] exit:label-text[34,35] enter:label-marker[35,36] exit:label-marker[35,36] exit:label-link[33,36] enter:resource[36,42] enter:resource-destination[37,41] exit:resource-destination[37,41] exit:resource[36,42] exit:link[33,42] exit:chunk-text[33,42] enter:attention-sequence[42,44] exit:attention-sequence[42,44] exit:strong[31,44] exit:chunk-text[31,44] enter:attention-sequence[44,45] exit:attention-sequence[44,45] exit:emphasis[30,45] exit:chunk-text[30,45] exit:paragraph[30,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,64] enter:chunk-text[47,63] enter:emphasis[47,63] enter:attention-sequence[47,48] exit:attention-sequence[47,48] enter:chunk-text[48,62] enter:data[48,62] exit:data[48,62] exit:chunk-text[48,62] enter:attention-sequence[62,63] exit:attention-sequence[62,63] exit:emphasis[47,63] exit:chunk-text[47,63] exit:paragraph[47,64] end=64
```

## parses: tree

```
Root[0,64]
  children[0]: Paragraph[0,18]
    children: Emphasis[0,17]
      children: Image[1,16] url[6,9] title[11,14]
        children: Text[3,4] value="x"
  children[1]: Paragraph[19,29]
    children[0]: Emphasis[19,26]
      children: Text[20,25] value="[x](a"
    children[1]: Text[26,28] value="b*"
  children[2]: Paragraph[30,46]
    children: Emphasis[30,45]
      children: Strong[31,44]
        children: Link[33,42] url[37,41]
          children: Text[34,35] value="x"
  children[3]: Paragraph[47,64]
    children: Emphasis[47,63]
      children[0]: Html[48,61] value="<x title=\"*\">"
      children[1]: Text[61,62] value="a"
```

## prints {"mode":"beautify"}: code

```
*![x](a*b "c*d")*

*[x](a*b*

***[x](/a*b)***

*<x title="*">a*
```

## prints {"mode":"copy"}: code

```
*![x](a*b "c*d")*

*[x](a*b*

***[x](/a*b)***

*<x title="*">a*

```
