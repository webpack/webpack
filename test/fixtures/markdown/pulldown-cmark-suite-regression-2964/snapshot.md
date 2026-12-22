## tokenizes: tokens

```
enter:paragraph[0,55] enter:chunk-text[0,54] enter:link[0,19] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,19] enter:resource-destination[5,17] exit:resource-destination[5,17] exit:resource[3,19] exit:link[0,19] enter:data[19,20] exit:data[19,20] enter:link[20,33] enter:label-link[20,23] enter:label-marker[20,21] exit:label-marker[20,21] enter:label-text[21,22] enter:chunk-text[21,22] enter:data[21,22] exit:data[21,22] exit:chunk-text[21,22] exit:label-text[21,22] enter:label-marker[22,23] exit:label-marker[22,23] exit:label-link[20,23] enter:resource[23,33] enter:resource-destination[25,31] exit:resource-destination[25,31] exit:resource[23,33] exit:link[20,33] enter:data[33,34] exit:data[33,34] enter:link[34,45] enter:label-link[34,37] enter:label-marker[34,35] exit:label-marker[34,35] enter:label-text[35,36] enter:chunk-text[35,36] enter:data[35,36] exit:data[35,36] exit:chunk-text[35,36] exit:label-text[35,36] enter:label-marker[36,37] exit:label-marker[36,37] exit:label-link[34,37] enter:resource[37,45] enter:resource-destination[39,43] exit:resource-destination[39,43] exit:resource[37,45] exit:link[34,45] enter:data[45,46] exit:data[45,46] enter:link[46,54] enter:label-link[46,49] enter:label-marker[46,47] exit:label-marker[46,47] enter:label-text[47,48] enter:chunk-text[47,48] enter:data[47,48] exit:data[47,48] exit:chunk-text[47,48] exit:label-text[47,48] enter:label-marker[48,49] exit:label-marker[48,49] exit:label-link[46,49] enter:resource[49,54] enter:resource-destination[51,52] exit:resource-destination[51,52] exit:resource[49,54] exit:link[46,54] exit:chunk-text[0,54] exit:paragraph[0,55] end=55
```

## parses: tree

```
Root[0,55]
  children: Paragraph[0,55]
    children[0]: Link[0,19] url[5,17]
      children: Text[1,2] value="x"
    children[1]: Text[19,20] value="\n"
    children[2]: Link[20,33] url[25,31]
      children: Text[21,22] value="x"
    children[3]: Text[33,34] value="\n"
    children[4]: Link[34,45] url[39,43]
      children: Text[35,36] value="x"
    children[5]: Text[45,46] value="\n"
    children[6]: Link[46,54] url[51,52]
      children: Text[47,48] value="x"
```

## prints {"mode":"beautify"}: code

```
[x](first\u0000second)
[x](start\u0000)
[x](\u0000end)
[x](\u0000)
```

## prints {"mode":"copy"}: code

```
[x](<first\u0000second>)
[x](<start\u0000>)
[x](<\u0000end>)
[x](<\u0000>)

```
