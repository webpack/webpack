## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,1] exit:data[0,1] enter:data[1,2] exit:data[1,2] enter:data[2,8] exit:data[2,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,32] enter:chunk-text[10,31] enter:data[10,11] exit:data[10,11] enter:data[11,31] exit:data[11,31] exit:chunk-text[10,31] exit:paragraph[10,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Paragraph[0,9]
    children: Text[0,8] value="![[foo]]"
  children[1]: Paragraph[10,32]
    children: Text[10,31] value="[[foo]]: /url \"title\""
```

## prints {"mode":"beautify"}: code

```
![[foo]]

[[foo]]: /url "title"
```

## prints {"mode":"copy"}: code

```
![[foo]]

[[foo]]: /url "title"

```
