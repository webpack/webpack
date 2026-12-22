## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:emphasis[0,11] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,10] enter:data[1,10] exit:data[1,10] exit:chunk-text[1,10] enter:attention-sequence[10,11] exit:attention-sequence[10,11] exit:emphasis[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,29] enter:chunk-text[13,28] enter:link[13,28] enter:label-link[13,24] enter:label-marker[13,14] exit:label-marker[13,14] enter:label-text[14,23] enter:chunk-text[14,23] enter:data[14,23] exit:data[14,23] exit:chunk-text[14,23] exit:label-text[14,23] enter:label-marker[23,24] exit:label-marker[23,24] exit:label-link[13,24] enter:resource[24,28] enter:resource-destination[25,27] exit:resource-destination[25,27] exit:resource[24,28] exit:link[13,28] exit:chunk-text[13,28] exit:paragraph[13,29] enter:line-ending-blank[29,30] exit:line-ending-blank[29,30] enter:paragraph[30,47] enter:chunk-text[30,46] enter:label-image[30,46] enter:label-marker[30,31] exit:label-marker[30,31] enter:label-link[31,42] enter:label-marker[31,32] exit:label-marker[31,32] enter:label-text[32,41] enter:chunk-text[32,41] enter:data[32,41] exit:data[32,41] exit:chunk-text[32,41] exit:label-text[32,41] enter:label-marker[41,42] exit:label-marker[41,42] exit:label-link[31,42] enter:resource[42,46] enter:resource-destination[43,45] exit:resource-destination[43,45] exit:resource[42,46] exit:label-image[30,46] exit:chunk-text[30,46] exit:paragraph[30,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:paragraph[48,63] enter:chunk-text[48,62] enter:strong[48,53] enter:attention-sequence[48,50] exit:attention-sequence[48,50] enter:chunk-text[50,51] enter:data[50,51] exit:data[50,51] exit:chunk-text[50,51] enter:attention-sequence[51,53] exit:attention-sequence[51,53] exit:strong[48,53] enter:data[53,62] exit:data[53,62] exit:chunk-text[48,62] exit:paragraph[48,63] end=63
```

## parses: tree

```
Root[0,63]
  children[0]: Paragraph[0,12]
    children: Emphasis[0,11]
      children[0]: Text[1,2] value="a"
      children[1]: Text[2,3] value="\n"
      children[2]: Text[7,10] value="# b"
  children[1]: Paragraph[13,29]
    children: Link[13,28] url[25,27]
      children[0]: Text[14,15] value="a"
      children[1]: Text[15,16] value="\n"
      children[2]: Text[20,23] value="- b"
  children[2]: Paragraph[30,47]
    children: Image[30,46] url[43,45]
      children[0]: Text[32,33] value="a"
      children[1]: Text[33,34] value="\n"
      children[2]: Text[38,41] value="> b"
  children[3]: Paragraph[48,63]
    children[0]: Strong[48,53]
      children: Text[50,51] value="a"
    children[1]: Text[53,54] value="\n"
    children[2]: Text[58,62] value="1. b"
```

## prints {"mode":"beautify"}: code

```
*a
    # b*

[a
    - b](/u)

![a
    > b](/i)

**a**
1\. b
```

## prints {"mode":"copy"}: code

```
*a
    # b*

[a
    - b](/u)

![a
    > b](/i)

**a**
    1. b

```
