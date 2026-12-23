## tokenizes: tokens

```
enter:paragraph[0,36] enter:chunk-text[0,35] enter:data[0,6] exit:data[0,6] enter:html-text[6,22] exit:html-text[6,22] enter:data[22,28] exit:data[22,28] enter:html-text[28,35] exit:html-text[28,35] exit:chunk-text[0,35] exit:paragraph[0,36] end=36
```

## parses: tree

```
Root[0,36]
  children: Paragraph[0,36]
    children[0]: Text[0,6] value="First "
    children[1]: Html[6,22] value="<span title=\"�\">"
    children[2]: Text[22,28] value="Second"
    children[3]: Html[28,35] value="</span>"
```

## prints {"mode":"beautify"}: code

```
First <span title="�">Second</span>

```

## prints {"mode":"copy"}: code

```
First <span title="\u0000">Second</span>

```
