## tokenizes: tokens

```
enter:paragraph[0,29] enter:chunk-text[0,28] enter:link[0,28] enter:label-link[0,23] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,22] enter:chunk-text[1,22] enter:html-text[1,12] exit:html-text[1,12] enter:data[12,22] exit:data[12,22] exit:chunk-text[1,22] exit:label-text[1,22] enter:label-marker[22,23] exit:label-marker[22,23] exit:label-link[0,23] enter:resource[23,28] enter:resource-destination[24,27] exit:resource-destination[24,27] exit:resource[23,28] exit:link[0,28] exit:chunk-text[0,28] exit:paragraph[0,29] end=29
```

## parses: tree

```
Root[0,29]
  children: Paragraph[0,29]
    children: Link[0,28] url[24,27]
      children[0]: Html[1,12] value="<!-- ok -->"
      children[1]: Text[12,22] value=" <!-- open"
```

## prints {"mode":"beautify"}: code

```
[<!-- ok --> <!-- open](url)

```
