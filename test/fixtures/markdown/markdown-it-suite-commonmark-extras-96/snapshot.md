## tokenizes: tokens

```
enter:paragraph[0,21] enter:chunk-text[0,20] enter:link[0,20] enter:label-link[0,6] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,5] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] exit:label-text[1,5] enter:label-marker[5,6] exit:label-marker[5,6] exit:label-link[0,6] enter:resource[6,20] enter:resource-destination[8,18] exit:resource-destination[8,18] exit:resource[6,20] exit:link[0,20] exit:chunk-text[0,20] exit:paragraph[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,47] enter:chunk-text[22,46] enter:link[22,46] enter:label-link[22,28] enter:label-marker[22,23] exit:label-marker[22,23] enter:label-text[23,27] enter:chunk-text[23,27] enter:data[23,27] exit:data[23,27] exit:chunk-text[23,27] exit:label-text[23,27] enter:label-marker[27,28] exit:label-marker[27,28] exit:label-link[22,28] enter:resource[28,46] enter:resource-destination[29,32] exit:resource-destination[29,32] enter:resource-title[34,44] exit:resource-title[34,44] exit:resource[28,46] exit:link[22,46] exit:chunk-text[22,46] exit:paragraph[22,47] end=47
```

## parses: tree

```
Root[0,47]
  children[0]: Paragraph[0,21]
    children: Link[0,20] url[8,18]
      children: Text[1,5] value="test"
  children[1]: Paragraph[22,47]
    children: Link[22,46] url[29,32] title[34,44]
      children: Text[23,27] value="test"
```

## prints {"mode":"beautify"}: code

```
[test](\\f\\o\\o\>\\)

[test](foo "\\\"\\b\\a\\r")
```

## prints {"mode":"copy"}: code

```
[test](<\f\o\o\>\\>)

[test](foo "\\\"\b\a\r")

```
