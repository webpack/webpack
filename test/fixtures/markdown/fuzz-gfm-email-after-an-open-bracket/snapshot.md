## tokenizes: tokens

```
enter:paragraph[0,37] enter:chunk-text[0,36] enter:data[0,5] exit:data[0,5] enter:html-text[5,24] exit:html-text[5,24] enter:data[24,36] exit:data[24,36] exit:chunk-text[0,36] exit:paragraph[0,37] end=37
```

## parses: tree

```
Root[0,37]
  children: Paragraph[0,37]
    children[0]: Text[0,5] value="[foo "
    children[1]: Html[5,24] value="<bar attr=\"](baz)\">"
    children[2]: Text[24,25] value="\n"
    children[3]: Text[25,36] value="foo@bar.baz"
```

## prints {"mode":"beautify"}: code

```
[foo <bar attr="](baz)">
foo@bar.baz

```
