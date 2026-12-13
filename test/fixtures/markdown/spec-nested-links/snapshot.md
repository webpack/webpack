## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:link[0,13] enter:label-link[0,10] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,9] enter:chunk-text[1,9] enter:data[1,3] exit:data[1,3] enter:link[3,9] enter:label-link[3,6] enter:label-marker[3,4] exit:label-marker[3,4] enter:label-text[4,5] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] exit:label-text[4,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[3,6] enter:resource[6,9] enter:resource-destination[7,8] exit:resource-destination[7,8] exit:resource[6,9] exit:link[3,9] exit:chunk-text[1,9] exit:label-text[1,9] enter:label-marker[9,10] exit:label-marker[9,10] exit:label-link[0,10] enter:resource[10,13] enter:resource-destination[11,12] exit:resource-destination[11,12] exit:resource[10,13] exit:link[0,13] exit:chunk-text[0,13] exit:paragraph[0,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,30] enter:chunk-text[15,29] enter:link[15,29] enter:label-link[15,26] enter:label-marker[15,16] exit:label-marker[15,16] enter:label-text[16,25] enter:chunk-text[16,25] enter:data[16,18] exit:data[16,18] enter:label-image[18,25] enter:label-marker[18,19] exit:label-marker[18,19] enter:label-link[19,22] enter:label-marker[19,20] exit:label-marker[19,20] enter:label-text[20,21] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] exit:label-text[20,21] enter:label-marker[21,22] exit:label-marker[21,22] exit:label-link[19,22] enter:resource[22,25] enter:resource-destination[23,24] exit:resource-destination[23,24] exit:resource[22,25] exit:label-image[18,25] exit:chunk-text[16,25] exit:label-text[16,25] enter:label-marker[25,26] exit:label-marker[25,26] exit:label-link[15,26] enter:resource[26,29] enter:resource-destination[27,28] exit:resource-destination[27,28] exit:resource[26,29] exit:link[15,29] exit:chunk-text[15,29] exit:paragraph[15,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,46] enter:chunk-text[31,45] enter:label-image[31,45] enter:label-marker[31,32] exit:label-marker[31,32] enter:label-link[32,42] enter:label-marker[32,33] exit:label-marker[32,33] enter:label-text[33,41] enter:chunk-text[33,41] enter:data[33,35] exit:data[33,35] enter:link[35,41] enter:label-link[35,38] enter:label-marker[35,36] exit:label-marker[35,36] enter:label-text[36,37] enter:chunk-text[36,37] enter:data[36,37] exit:data[36,37] exit:chunk-text[36,37] exit:label-text[36,37] enter:label-marker[37,38] exit:label-marker[37,38] exit:label-link[35,38] enter:resource[38,41] enter:resource-destination[39,40] exit:resource-destination[39,40] exit:resource[38,41] exit:link[35,41] exit:chunk-text[33,41] exit:label-text[33,41] enter:label-marker[41,42] exit:label-marker[41,42] exit:label-link[32,42] enter:resource[42,45] enter:resource-destination[43,44] exit:resource-destination[43,44] exit:resource[42,45] exit:label-image[31,45] exit:chunk-text[31,45] exit:paragraph[31,46] end=46
```

## parses: tree

```
Root[0,46]
  children[0]: Paragraph[0,14]
    children[0]: Text[0,3] value="[a "
    children[1]: Link[3,9] url[7,8]
      children: Text[4,5] value="b"
    children[2]: Text[9,13] value="](d)"
  children[1]: Paragraph[15,30]
    children: Link[15,29] url[27,28]
      children[0]: Text[16,18] value="a "
      children[1]: Image[18,25] url[23,24]
        children: Text[20,21] value="b"
  children[2]: Paragraph[31,46]
    children: Image[31,45] url[43,44]
      children[0]: Text[33,35] value="a "
      children[1]: Link[35,41] url[39,40]
        children: Text[36,37] value="b"
```

## prints {"mode":"beautify"}: code

```
[a [b](c)](d)

[a ![b](c)](d)

![a [b](c)](d)
```

## prints {"mode":"copy"}: code

```
[a [b](c)](d)

[a ![b](c)](d)

![a [b](c)](d)

```
