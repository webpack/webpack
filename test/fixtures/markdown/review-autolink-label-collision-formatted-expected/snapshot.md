## tokenizes: tokens

```
enter:paragraph[0,33] enter:chunk-text[0,32] enter:link[0,32] enter:label-link[0,25] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,24] enter:chunk-text[1,24] enter:data[1,21] exit:data[1,21] enter:emphasis[21,24] enter:attention-sequence[21,22] exit:attention-sequence[21,22] enter:chunk-text[22,23] enter:data[22,23] exit:data[22,23] exit:chunk-text[22,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[21,24] exit:chunk-text[1,24] exit:label-text[1,24] enter:label-marker[24,25] exit:label-marker[24,25] exit:label-link[0,25] enter:resource[25,32] enter:resource-destination[26,31] exit:resource-destination[26,31] exit:resource[25,32] exit:link[0,32] exit:chunk-text[0,32] exit:paragraph[0,33] end=33
```

## parses: tree

```
Root[0,33]
  children: Paragraph[0,33]
    children: Link[0,32] url[26,31]
      children[0]: Text[1,21] value="https://example.com/"
      children[1]: Emphasis[21,24]
        children: Text[22,23] value="a"
```

## prints {"mode":"beautify"}: code

```
[https://example.com/*a*](/next)
```

## prints {"mode":"copy"}: code

```
[https://example.com/*a*](/next)

```
