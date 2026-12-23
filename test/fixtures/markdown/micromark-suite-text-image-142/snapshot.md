## tokenizes: tokens

```
enter:paragraph[0,22] enter:chunk-text[0,21] enter:data[0,1] exit:data[0,1] enter:data[1,21] exit:data[1,21] exit:chunk-text[0,21] exit:paragraph[0,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,31] enter:chunk-text[23,31] enter:data[23,24] exit:data[23,24] enter:data[24,25] exit:data[24,25] enter:data[25,31] exit:data[25,31] exit:chunk-text[23,31] exit:paragraph[23,31] end=31
```

## parses: tree

```
Root[0,31]
  children[0]: Paragraph[0,22]
    children: Text[0,21] value="[[foo]]: /url \"title\""
  children[1]: Paragraph[23,31]
    children: Text[23,31] value="![[foo]]"
```

## prints {"mode":"beautify"}: code

```
[[foo]]: /url "title"

![[foo]]
```
