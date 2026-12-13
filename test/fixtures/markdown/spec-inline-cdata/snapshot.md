## tokenizes: tokens

```
enter:paragraph[0,20] enter:chunk-text[0,19] enter:data[0,5] exit:data[0,5] enter:data[5,6] exit:data[5,6] enter:data[6,12] exit:data[6,12] enter:data[12,19] exit:data[12,19] exit:chunk-text[0,19] exit:paragraph[0,20] end=20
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

## prints {"mode":"copy"}: code

```
foo <![CDATA[>&<]]>

```
