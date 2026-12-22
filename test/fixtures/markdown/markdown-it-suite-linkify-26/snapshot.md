## tokenizes: tokens

```
enter:paragraph[0,54] enter:chunk-text[0,53] enter:html-text[0,30] exit:html-text[0,30] enter:data[30,49] exit:data[30,49] enter:html-text[49,53] exit:html-text[49,53] exit:chunk-text[0,53] exit:paragraph[0,54] end=54
```

## parses: tree

```
Root[0,54]
  children: Paragraph[0,54]
    children[0]: Html[0,30] value="<a href=\"https://example.com\">"
    children[1]: Text[30,49] value="https://example.com"
    children[2]: Html[49,53] value="</a>"
```

## prints {"mode":"beautify"}: code

```
<a href="https://example.com">https://example.com</a>

```
