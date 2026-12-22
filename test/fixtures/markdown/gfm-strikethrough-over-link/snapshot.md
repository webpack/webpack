## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,4] exit:data[0,4] enter:link[4,13] enter:label-link[4,9] enter:label-marker[4,5] exit:label-marker[4,5] enter:label-text[5,8] enter:chunk-text[5,8] enter:data[5,8] exit:data[5,8] exit:chunk-text[5,8] exit:label-text[5,8] enter:label-marker[8,9] exit:label-marker[8,9] exit:label-link[4,9] enter:resource[9,13] enter:resource-destination[10,12] exit:resource-destination[10,12] exit:resource[9,13] exit:link[4,13] enter:data[13,17] exit:data[13,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,32] enter:chunk-text[19,31] enter:data[19,21] exit:data[19,21] enter:link[21,28] enter:label-link[21,24] enter:label-marker[21,22] exit:label-marker[21,22] enter:label-text[22,23] enter:chunk-text[22,23] enter:data[22,23] exit:data[22,23] exit:chunk-text[22,23] exit:label-text[22,23] enter:label-marker[23,24] exit:label-marker[23,24] exit:label-link[21,24] enter:resource[24,28] enter:resource-destination[25,27] exit:resource-destination[25,27] exit:resource[24,28] exit:link[21,28] enter:data[28,31] exit:data[28,31] exit:chunk-text[19,31] exit:paragraph[19,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Paragraph[0,18]
    children[0]: Text[0,4] value="~~a "
    children[1]: Link[4,13] url[10,12]
      children: Text[5,8] value="b~~"
    children[2]: Text[13,17] value=" d~~"
  children[1]: Paragraph[19,32]
    children[0]: Text[19,21] value="~~"
    children[1]: Link[21,28] url[25,27]
      children: Text[22,23] value="e"
    children[2]: Text[28,31] value="~~g"
```

## prints {"mode":"beautify"}: code

```
~~a [b~~](/c) d~~

~~[e](/f)~~g
```

## prints {"mode":"copy"}: code

```
~~a [b~~](/c) d~~

~~[e](/f)~~g

```
