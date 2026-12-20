## tokenizes: tokens

```
enter:paragraph[0,50] enter:chunk-text[0,49] enter:data[0,10] exit:data[0,10] enter:link[10,49] enter:label-link[10,43] enter:label-marker[10,11] exit:label-marker[10,11] enter:label-text[11,42] enter:chunk-text[11,42] enter:data[11,17] exit:data[11,17] enter:link[17,40] enter:label-link[17,34] enter:label-marker[17,18] exit:label-marker[17,18] enter:label-text[18,33] enter:chunk-text[18,33] enter:data[18,22] exit:data[18,22] enter:link[22,33] enter:label-link[22,27] enter:label-marker[22,23] exit:label-marker[22,23] enter:label-text[23,26] enter:chunk-text[23,26] enter:data[23,26] exit:data[23,26] exit:chunk-text[23,26] exit:label-text[23,26] enter:label-marker[26,27] exit:label-marker[26,27] exit:label-link[22,27] enter:resource[27,33] enter:resource-destination[28,32] exit:resource-destination[28,32] exit:resource[27,33] exit:link[22,33] exit:chunk-text[18,33] exit:label-text[18,33] enter:label-marker[33,34] exit:label-marker[33,34] exit:label-link[17,34] enter:resource[34,40] enter:resource-destination[35,39] exit:resource-destination[35,39] exit:resource[34,40] exit:link[17,40] enter:data[40,42] exit:data[40,42] exit:chunk-text[11,42] exit:label-text[11,42] enter:label-marker[42,43] exit:label-marker[42,43] exit:label-link[10,43] enter:resource[43,49] enter:resource-destination[44,48] exit:resource-destination[44,48] exit:resource[43,49] exit:link[10,49] exit:chunk-text[0,49] exit:paragraph[0,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:paragraph[51,100] enter:chunk-text[51,99] enter:data[51,60] exit:data[51,60] enter:link[60,99] enter:label-link[60,93] enter:label-marker[60,61] exit:label-marker[60,61] enter:label-text[61,92] enter:chunk-text[61,92] enter:data[61,67] exit:data[61,67] enter:link[67,90] enter:label-link[67,84] enter:label-marker[67,68] exit:label-marker[67,68] enter:label-text[68,83] enter:chunk-text[68,83] enter:data[68,72] exit:data[68,72] enter:link[72,83] enter:label-link[72,77] enter:label-marker[72,73] exit:label-marker[72,73] enter:label-text[73,76] enter:chunk-text[73,76] enter:data[73,76] exit:data[73,76] exit:chunk-text[73,76] exit:label-text[73,76] enter:label-marker[76,77] exit:label-marker[76,77] exit:label-link[72,77] enter:resource[77,83] enter:resource-destination[78,82] exit:resource-destination[78,82] exit:resource[77,83] exit:link[72,83] exit:chunk-text[68,83] exit:label-text[68,83] enter:label-marker[83,84] exit:label-marker[83,84] exit:label-link[67,84] enter:resource[84,90] enter:resource-destination[85,89] exit:resource-destination[85,89] exit:resource[84,90] exit:link[67,90] enter:data[90,92] exit:data[90,92] exit:chunk-text[61,92] exit:label-text[61,92] enter:label-marker[92,93] exit:label-marker[92,93] exit:label-link[60,93] enter:resource[93,99] enter:resource-destination[94,98] exit:resource-destination[94,98] exit:resource[93,99] exit:link[60,99] exit:chunk-text[51,99] exit:paragraph[51,100] end=100
```

## parses: tree

```
Root[0,100]
  children[0]: Paragraph[0,50]
    children[0]: Text[0,22] value="~~first~~ [foo ~~[bar "
    children[1]: Link[22,33] url[28,32]
      children: Text[23,26] value="baz"
    children[2]: Text[33,49] value="](/uri)~~](/uri)"
  children[1]: Paragraph[51,100]
    children[0]: Text[51,72] value="~~before [foo ~~[bar "
    children[1]: Link[72,83] url[78,82]
      children: Text[73,76] value="baz"
    children[2]: Text[83,99] value="](/uri)~~](/uri)"
```

## prints {"mode":"beautify"}: code

```
~~first~~ [foo ~~[bar [baz](/uri)](/uri)~~](/uri)

~~before [foo ~~[bar [baz](/uri)](/uri)~~](/uri)
```

## prints {"mode":"copy"}: code

```
~~first~~ [foo ~~[bar [baz](/uri)](/uri)~~](/uri)

~~before [foo ~~[bar [baz](/uri)](/uri)~~](/uri)

```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,100]
  children[0]: Paragraph[0,50]
    children[0]: Delete[0,9]
      children: Text[2,7] value="first"
    children[1]: Text[9,15] value=" [foo "
    children[2]: Delete[15,42]
      children[0]: Text[17,22] value="[bar "
      children[1]: Link[22,33] url[28,32]
        children: Text[23,26] value="baz"
      children[2]: Text[33,40] value="](/uri)"
    children[3]: Text[42,49] value="](/uri)"
  children[1]: Paragraph[51,100]
    children[0]: Text[51,65] value="~~before [foo "
    children[1]: Delete[65,92]
      children[0]: Text[67,72] value="[bar "
      children[1]: Link[72,83] url[78,82]
        children: Text[73,76] value="baz"
      children[2]: Text[83,90] value="](/uri)"
    children[2]: Text[92,99] value="](/uri)"
```
