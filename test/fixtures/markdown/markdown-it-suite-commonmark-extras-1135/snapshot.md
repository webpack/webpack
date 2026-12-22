## tokenizes: tokens

```
enter:paragraph[0,23] enter:chunk-text[0,22] enter:data[0,11] exit:data[0,11] enter:hard-break-escape[11,13] exit:hard-break-escape[11,13] enter:data[13,22] exit:data[13,22] exit:chunk-text[0,22] exit:paragraph[0,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,30] enter:chunk-text[24,29] enter:data[24,29] exit:data[24,29] exit:chunk-text[24,29] exit:paragraph[24,30] end=30
```

## parses: tree

```
Root[0,30]
  children[0]: Definition[0,23] name="foo" value="foo" url[7,12] title[16,21]
  children[1]: Paragraph[24,30]
    children: LinkReference[24,29] name="foo" value="foo"
      children: Text[25,28] value="foo"
```

## prints {"mode":"beautify"}: code

```
[foo]: /url\\ "title"

[foo]
```

## prints {"mode":"copy"}: code

```
[foo]: /url\
  "title"

[foo]

```
