## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,12] exit:data[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,26] enter:chunk-text[14,26] enter:data[14,19] exit:data[14,19] enter:data[19,23] exit:data[19,23] enter:character-escape[23,25] exit:character-escape[23,25] enter:data[25,26] exit:data[25,26] exit:chunk-text[14,26] exit:paragraph[14,26] end=26
```

## parses: tree

```
Root[0,26]
  children[0]: Definition[0,13] name="foo!" value="foo!" url[8,12]
  children[1]: Paragraph[14,26]
    children[0]: Text[14,23] value="[bar][foo"
    children[1]: Text[23,25] value="!"
    children[2]: Text[25,26] value="]"
```

## prints {"mode":"beautify"}: code

```
[foo!]: /url

[bar][foo\!]
```
