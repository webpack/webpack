## tokenizes: tokens

```
enter:paragraph[0,63] enter:chunk-text[0,62] enter:link[0,21] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,21] enter:resource-destination[4,5] exit:resource-destination[4,5] enter:resource-title[7,19] exit:resource-title[7,19] exit:resource[3,21] exit:link[0,21] enter:data[21,22] exit:data[21,22] enter:link[22,37] enter:label-link[22,25] enter:label-marker[22,23] exit:label-marker[22,23] enter:label-text[23,24] enter:chunk-text[23,24] enter:data[23,24] exit:data[23,24] exit:chunk-text[23,24] exit:label-text[23,24] enter:label-marker[24,25] exit:label-marker[24,25] exit:label-link[22,25] enter:resource[25,37] enter:resource-destination[26,27] exit:resource-destination[26,27] enter:resource-title[29,35] exit:resource-title[29,35] exit:resource[25,37] exit:link[22,37] enter:data[37,38] exit:data[37,38] enter:link[38,51] enter:label-link[38,41] enter:label-marker[38,39] exit:label-marker[38,39] enter:label-text[39,40] enter:chunk-text[39,40] enter:data[39,40] exit:data[39,40] exit:chunk-text[39,40] exit:label-text[39,40] enter:label-marker[40,41] exit:label-marker[40,41] exit:label-link[38,41] enter:resource[41,51] enter:resource-destination[42,43] exit:resource-destination[42,43] enter:resource-title[45,49] exit:resource-title[45,49] exit:resource[41,51] exit:link[38,51] enter:data[51,52] exit:data[51,52] enter:link[52,62] enter:label-link[52,55] enter:label-marker[52,53] exit:label-marker[52,53] enter:label-text[53,54] enter:chunk-text[53,54] enter:data[53,54] exit:data[53,54] exit:chunk-text[53,54] exit:label-text[53,54] enter:label-marker[54,55] exit:label-marker[54,55] exit:label-link[52,55] enter:resource[55,62] enter:resource-destination[56,57] exit:resource-destination[56,57] enter:resource-title[59,60] exit:resource-title[59,60] exit:resource[55,62] exit:link[52,62] exit:chunk-text[0,62] exit:paragraph[0,63] end=63
```

## parses: tree

```
Root[0,63]
  children: Paragraph[0,63]
    children[0]: Link[0,21] url[4,5] title[7,19]
      children: Text[1,2] value="x"
    children[1]: Text[21,22] value="\n"
    children[2]: Link[22,37] url[26,27] title[29,35]
      children: Text[23,24] value="x"
    children[3]: Text[37,38] value="\n"
    children[4]: Link[38,51] url[42,43] title[45,49]
      children: Text[39,40] value="x"
    children[5]: Text[51,52] value="\n"
    children[6]: Link[52,62] url[56,57] title[59,60]
      children: Text[53,54] value="x"
```

## prints {"mode":"beautify"}: code

```
[x](x "first\u0000second")
[x](x "start\u0000")
[x](x "\u0000end")
[x](x "\u0000")
```

## prints {"mode":"copy"}: code

```
[x](x "first\u0000second")
[x](x "start\u0000")
[x](x "\u0000end")
[x](x "\u0000")

```
