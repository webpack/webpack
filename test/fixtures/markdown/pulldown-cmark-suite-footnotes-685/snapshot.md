## tokenizes: tokens

```
enter:paragraph[0,32] enter:chunk-text[0,31] enter:link[0,31] enter:label-link[0,10] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,9] enter:chunk-text[1,9] enter:data[1,5] exit:data[1,5] enter:data[5,9] exit:data[5,9] exit:chunk-text[1,9] exit:label-text[1,9] enter:label-marker[9,10] exit:label-marker[9,10] exit:label-link[0,10] enter:resource[10,31] enter:resource-destination[11,30] exit:resource-destination[11,30] exit:resource[10,31] exit:link[0,31] exit:chunk-text[0,31] exit:paragraph[0,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:paragraph[33,44] enter:chunk-text[33,43] enter:data[33,43] exit:data[33,43] exit:chunk-text[33,43] exit:paragraph[33,44] end=44
```

## parses: tree

```
Root[0,44]
  children[0]: Paragraph[0,32]
    children[0]: Text[0,5] value="[link"
    children[1]: LinkReference[5,9] name="^1" value="^1"
      children: Text[6,8] value="^1"
    children[2]: Text[9,31] value="](https://example.com)"
  children[1]: Definition[33,44] name="^1" value="^1" url[39,43]
```

## prints {"mode":"beautify"}: code

```
[link[^1]](https://example.com)

[^1]: note
```

## prints {"mode":"copy"}: code

```
[link[^1]](https://example.com)

[^1]: note

```
