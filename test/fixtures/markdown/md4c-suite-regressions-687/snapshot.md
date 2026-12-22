## tokenizes: tokens

```
enter:html-flow[0,9] exit:html-flow[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:atx-heading[10,20] enter:atx-heading-sequence[10,11] exit:atx-heading-sequence[10,11] enter:atx-heading-text[12,19] enter:chunk-text[12,19] enter:data[12,19] exit:data[12,19] exit:chunk-text[12,19] exit:atx-heading-text[12,19] exit:atx-heading[10,20] end=20
```

## parses: tree

```
Root[0,20]
  children[0]: Html[0,9] value="<prefix>\n"
  children[1]: Heading[10,20] value=1
    children: Text[12,19] value="Heading"
```

## prints {"mode":"beautify"}: code

```
<prefix>

# Heading

```
