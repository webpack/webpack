## tokenizes: tokens

```
enter:html-flow[0,38] exit:html-flow[0,38] enter:line-ending-blank[38,39] exit:line-ending-blank[38,39] enter:paragraph[39,43] enter:chunk-text[39,42] enter:data[39,42] exit:data[39,42] exit:chunk-text[39,42] exit:paragraph[39,43] end=43
```

## parses: tree

```
Root[0,43]
  children[0]: Html[0,38] value="<textarea>\n\n*foo*\n\n_bar_\n\n</textarea>\n"
  children[1]: Paragraph[39,43]
    children: Text[39,42] value="baz"
```

## prints {"mode":"beautify"}: code

```
<textarea>

*foo*

_bar_

</textarea>

baz

```
