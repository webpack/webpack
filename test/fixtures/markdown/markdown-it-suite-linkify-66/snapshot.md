## tokenizes: tokens

```
enter:paragraph[0,37] enter:chunk-text[0,36] enter:data[0,23] exit:data[0,23] enter:link[23,33] enter:label-link[23,28] enter:label-marker[23,24] exit:label-marker[23,24] enter:label-text[24,27] enter:chunk-text[24,27] enter:data[24,27] exit:data[24,27] exit:chunk-text[24,27] exit:label-text[24,27] enter:label-marker[27,28] exit:label-marker[27,28] exit:label-link[23,28] enter:resource[28,33] enter:resource-destination[29,32] exit:resource-destination[29,32] exit:resource[28,33] exit:link[23,33] enter:data[33,36] exit:data[33,36] exit:chunk-text[0,36] exit:paragraph[0,37] end=37
```

## parses: tree

```
Root[0,37]
  children: Paragraph[0,37]
    children[0]: Text[0,23] value="https://example.com/foo"
    children[1]: Link[23,33] url[29,32]
      children: Text[24,27] value="123"
    children[2]: Text[33,36] value="bar"
```

## prints {"mode":"beautify"}: code

```
https://example.com/foo[123](456)bar
```

## prints {"mode":"copy"}: code

```
https://example.com/foo[123](456)bar

```
