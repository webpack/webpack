## tokenizes: tokens

```
enter:paragraph[0,10] enter:chunk-text[0,9] enter:data[0,9] exit:data[0,9] exit:chunk-text[0,9] exit:paragraph[0,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:html-flow[11,15] exit:html-flow[11,15] end=15
```

## parses: tree

```
Root[0,15]
  children[0]: Paragraph[0,10]
    children: Text[0,9] value="Paragraph"
  children[1]: Html[11,15] value="<div"
```

## prints {"mode":"beautify"}: code

```
Paragraph

<div
```
