## tokenizes: tokens

```
enter:paragraph[0,47] enter:chunk-text[0,46] enter:html-text[0,4] exit:html-text[0,4] enter:link[4,46] enter:label-link[4,25] enter:label-marker[4,5] exit:label-marker[4,5] enter:label-text[5,24] enter:chunk-text[5,24] enter:data[5,24] exit:data[5,24] exit:chunk-text[5,24] exit:label-text[5,24] enter:label-marker[24,25] exit:label-marker[24,25] exit:label-link[4,25] enter:resource[25,46] enter:resource-destination[26,45] exit:resource-destination[26,45] exit:resource[25,46] exit:link[4,46] exit:chunk-text[0,46] exit:paragraph[0,47] end=47
```

## parses: tree

```
Root[0,47]
  children: Paragraph[0,47]
    children[0]: Html[0,4] value="</a>"
    children[1]: Link[4,46] url[26,45]
      children: Text[5,24] value="https://example.com"
```

## prints {"mode":"beautify"}: code

```
</a>[https://example.com](https://example.com)

```
