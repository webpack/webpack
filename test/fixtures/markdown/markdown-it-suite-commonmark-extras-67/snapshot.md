## tokenizes: tokens

```
enter:paragraph[0,34] enter:chunk-text[0,33] enter:data[0,20] exit:data[0,20] enter:hard-break-escape[20,22] exit:hard-break-escape[20,22] enter:hard-break-escape[22,24] exit:hard-break-escape[22,24] enter:hard-break-escape[24,26] exit:hard-break-escape[24,26] enter:data[26,33] exit:data[26,33] exit:chunk-text[0,33] exit:paragraph[0,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,41] enter:chunk-text[35,40] enter:data[35,40] exit:data[35,40] exit:chunk-text[35,40] exit:paragraph[35,41] end=41
```

## parses: tree

```
Root[0,41]
  children[0]: Definition[0,34] name="foo" value="foo" url[7,11] title[13,32]
  children[1]: Paragraph[35,41]
    children: LinkReference[35,40] name="foo" value="foo"
      children: Text[36,39] value="foo"
```

## prints {"mode":"beautify"}: code

```
[foo]: /url "&#10;hello&#10;\\&#10;\\&#10;\\&#10;world&#10;"

[foo]
```

## prints {"mode":"copy"}: code

```
[foo]: /url "
hello
\
\
\
world
"

[foo]

```
