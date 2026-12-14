## tokenizes: tokens

```
enter:paragraph[0,34] enter:chunk-text[0,33] enter:link[0,33] enter:label-link[0,26] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,25] enter:chunk-text[1,25] enter:data[1,22] exit:data[1,22] enter:character-escape[22,24] exit:character-escape[22,24] enter:data[24,25] exit:data[24,25] exit:chunk-text[1,25] exit:label-text[1,25] enter:label-marker[25,26] exit:label-marker[25,26] exit:label-link[0,26] enter:resource[26,33] enter:resource-destination[27,32] exit:resource-destination[27,32] exit:resource[26,33] exit:link[0,33] exit:chunk-text[0,33] exit:paragraph[0,34] end=34
```

## parses: tree

```
Root[0,34]
  children: Paragraph[0,34]
    children: Link[0,33] url[27,32]
      children[0]: Text[1,22] value="https://example.com/a"
      children[1]: Text[22,24] value="["
      children[2]: Text[24,25] value="b"
```

## prints {"mode":"beautify"}: code

```
[https://example.com/a\[b](/next)
```

## prints {"mode":"copy"}: code

```
[https://example.com/a\[b](/next)

```
