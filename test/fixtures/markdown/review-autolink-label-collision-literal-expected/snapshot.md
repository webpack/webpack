## tokenizes: tokens

```
enter:paragraph[0,35] enter:chunk-text[0,34] enter:link[0,34] enter:label-link[0,27] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,26] enter:chunk-text[1,26] enter:data[1,21] exit:data[1,21] enter:character-escape[21,23] exit:character-escape[21,23] enter:data[23,24] exit:data[23,24] enter:character-escape[24,26] exit:character-escape[24,26] exit:chunk-text[1,26] exit:label-text[1,26] enter:label-marker[26,27] exit:label-marker[26,27] exit:label-link[0,27] enter:resource[27,34] enter:resource-destination[28,33] exit:resource-destination[28,33] exit:resource[27,34] exit:link[0,34] exit:chunk-text[0,34] exit:paragraph[0,35] end=35
```

## parses: tree

```
Root[0,35]
  children: Paragraph[0,35]
    children: Link[0,34] url[28,33]
      children[0]: Text[1,21] value="https://example.com/"
      children[1]: Text[21,23] value="*"
      children[2]: Text[23,24] value="a"
      children[3]: Text[24,26] value="*"
```

## prints {"mode":"beautify"}: code

```
[https://example.com/\*a\*](/next)
```

## prints {"mode":"copy"}: code

```
[https://example.com/\*a\*](/next)

```
