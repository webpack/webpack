## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,19] exit:data[0,19] exit:chunk-text[0,19] exit:paragraph[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,28] enter:chunk-text[21,28] enter:character-escape[21,23] exit:character-escape[21,23] enter:data[23,28] exit:data[23,28] exit:chunk-text[21,28] exit:paragraph[21,28] end=28
```

## parses: tree

```
Root[0,28]
  children[0]: Definition[0,20] name="foo" value="foo" url[7,11] title[13,18]
  children[1]: Paragraph[21,28]
    children[0]: Text[21,23] value="!"
    children[1]: LinkReference[23,28] name="foo" value="foo"
      children: Text[24,27] value="foo"
```

## prints {"mode":"beautify"}: code

```
[foo]: /url "title"

\![foo]
```
