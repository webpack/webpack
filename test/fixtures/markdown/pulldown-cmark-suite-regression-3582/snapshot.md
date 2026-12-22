## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,2] exit:data[0,2] enter:html-text[2,8] exit:html-text[2,8] enter:data[8,10] exit:data[8,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children[0]: Text[0,2] value="a "
    children[1]: Html[2,8] value="</t\n>"
    children[2]: Text[8,10] value=" b"
```

## prints {"mode":"beautify"}: code

```
a </t
    > b

```

## prints {"mode":"copy"}: code

```
a </t
	> b

```
