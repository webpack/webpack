## tokenizes: tokens

```
enter:html-flow[0,183] exit:html-flow[0,183] enter:line-ending-blank[183,184] exit:line-ending-blank[183,184] enter:paragraph[184,261] enter:chunk-text[184,260] enter:html-text[184,226] exit:html-text[184,226] enter:data[226,233] exit:data[226,233] enter:html-text[233,237] exit:html-text[233,237] enter:data[237,260] exit:data[237,260] exit:chunk-text[184,260] exit:paragraph[184,261] end=261
```

## parses: tree

```
Root[0,261]
  children[0]: Html[0,183] value="<!--\n\nThe folllowing takes from https://github.com/formio/angular/blob/a72af4c9989666502e89d5daaf27e8d1ea6fa6e3/README.md?plain=1#L204-L205\n\nThe space should be able to collapse\n\n-->\n"
  children[1]: Paragraph[184,261]
    children[0]: Html[184,226] value="<a href=\"https://form.io\" target=\"_blank\">"
    children[1]: Text[226,233] value="Form.io"
    children[2]: Html[233,237] value="</a>"
    children[3]: Text[237,260] value="       Text after link."
```

## prints {"mode":"beautify"}: code

```
<!--

The folllowing takes from https://github.com/formio/angular/blob/a72af4c9989666502e89d5daaf27e8d1ea6fa6e3/README.md?plain=1#L204-L205

The space should be able to collapse

-->

<a href="https://form.io" target="_blank">Form.io</a>       Text after link.

```
