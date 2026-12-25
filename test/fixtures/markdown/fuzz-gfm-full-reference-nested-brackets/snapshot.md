## tokenizes: tokens

```
enter:paragraph[0,36] enter:chunk-text[0,35] enter:data[0,15] exit:data[0,15] enter:character-escape[15,17] exit:character-escape[15,17] enter:data[17,25] exit:data[17,25] enter:character-escape[25,27] exit:character-escape[25,27] enter:data[27,35] exit:data[27,35] exit:chunk-text[0,35] exit:paragraph[0,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,59] enter:chunk-text[37,58] enter:data[37,43] exit:data[37,43] enter:data[43,48] exit:data[43,48] enter:data[48,52] exit:data[48,52] enter:data[52,58] exit:data[52,58] exit:chunk-text[37,58] exit:paragraph[37,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:paragraph[60,77] enter:chunk-text[60,76] enter:data[60,64] exit:data[60,64] enter:data[64,76] exit:data[64,76] exit:chunk-text[60,76] exit:paragraph[60,77] end=77
```

## parses: tree

```
Root[0,77]
  children[0]: Definition[0,36] name="foo" value="foo" url[7,20] title[22,34]
  children[1]: Paragraph[37,59]
    children[0]: LinkReference[37,42] name="foo" value="foo"
      children: Text[38,41] value="foo"
    children[1]: Text[42,43] value="\n"
    children[2]: LinkReference[43,48] name="foo" value="foo"
      children: Text[44,47] value="foo"
    children[3]: Text[48,58] value="[ref[bar]]"
  children[2]: Paragraph[60,77]
    children: Text[60,76] value="[ref[bar]]: /uri"
```

## prints {"mode":"beautify"}: code

```
[foo]: /url\\bar*baz "foo\"bar\\baz"

[foo]
[foo][ref[bar]]

[ref[bar]]: /uri
```

## prints {"mode":"copy"}: code

```
[foo]: /url\bar\*baz "foo\"bar\baz"

[foo]
[foo][ref[bar]]

[ref[bar]]: /uri

```
