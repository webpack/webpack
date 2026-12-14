## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,4] exit:data[0,4] enter:html-text[4,19] exit:html-text[4,19] exit:chunk-text[0,19] exit:paragraph[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: Paragraph[0,20]
    children[0]: Text[0,4] value="foo "
    children[1]: Html[4,19] value="<![CDATA[>&<]]>"
```

## prints {"mode":"beautify"}: code

```
foo <![CDATA[>&<]]>

```
