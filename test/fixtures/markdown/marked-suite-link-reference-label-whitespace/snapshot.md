## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,15] enter:chunk-text[8,14] enter:data[8,14] exit:data[8,14] exit:chunk-text[8,14] exit:paragraph[8,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,22] enter:chunk-text[16,21] enter:data[16,21] exit:data[16,21] exit:chunk-text[16,21] exit:paragraph[16,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,60] enter:chunk-text[23,59] enter:data[23,35] exit:data[23,35] enter:data[35,47] exit:data[35,47] enter:data[47,59] exit:data[47,59] exit:chunk-text[23,59] exit:paragraph[23,60] end=60
```

## parses: tree

```
Root[0,60]
  children[0]: Paragraph[0,7]
    children: LinkReference[0,6] name="foo" value="foo "
      children: Text[1,5] value="foo "
  children[1]: Paragraph[8,15]
    children: LinkReference[8,14] name="bar" value=" bar"
      children: Text[9,13] value=" bar"
  children[2]: Paragraph[16,22]
    children: LinkReference[16,21] name="baz" value="baz"
      children: Text[17,20] value="baz"
  children[3]: Definition[23,35] name="foo" value="foo" url[30,34]
  children[4]: Definition[35,47] name="bar" value="bar" url[42,46]
  children[5]: Definition[47,60] name="baz" value="baz " url[55,59]
```

## prints {"mode":"beautify"}: code

```
[foo ]

[ bar]

[baz]

[foo]: /foo

[bar]: /bar

[baz ]: /baz
```

## prints {"mode":"copy"}: code

```
[foo ]

[ bar]

[baz]

[foo]: /foo
[bar]: /bar
[baz ]: /baz

```
