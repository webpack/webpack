## tokenizes: tokens

```
enter:paragraph[0,26] enter:chunk-text[0,25] enter:data[0,25] exit:data[0,25] exit:chunk-text[0,25] exit:paragraph[0,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:html-flow[27,42] exit:html-flow[27,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,75] enter:chunk-text[43,74] enter:data[43,74] exit:data[43,74] exit:chunk-text[43,74] exit:paragraph[43,75] enter:line-ending-blank[75,76] exit:line-ending-blank[75,76] enter:html-flow[76,151] exit:html-flow[76,151] end=151
```

## parses: tree

```
Root[0,151]
  children[0]: Paragraph[0,26]
    children: Text[0,25] value="Simple block on one line:"
  children[1]: Html[27,42] value="<div>foo</div>\n"
  children[2]: Paragraph[43,75]
    children: Text[43,74] value="And nested without indentation:"
  children[3]: Html[76,151] value="<div>\n<div>\n<div>\nfoo\n</div>\n<div style=\">\"/>\n</div>\n<div>bar</div>\n</div>\n"
```

## prints {"mode":"beautify"}: code

```
Simple block on one line:

<div>foo</div>

And nested without indentation:

<div>
<div>
<div>
foo
</div>
<div style=">"/>
</div>
<div>bar</div>
</div>

```
