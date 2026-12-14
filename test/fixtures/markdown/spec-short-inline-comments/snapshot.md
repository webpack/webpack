## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,4] exit:data[0,4] enter:html-text[4,9] exit:html-text[4,9] enter:data[9,17] exit:data[9,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,38] enter:chunk-text[19,37] enter:data[19,23] exit:data[19,23] enter:html-text[23,29] exit:html-text[23,29] enter:data[29,37] exit:data[29,37] exit:chunk-text[19,37] exit:paragraph[19,38] end=38
```

## parses: tree

```
Root[0,38]
  children[0]: Paragraph[0,18]
    children[0]: Text[0,4] value="foo "
    children[1]: Html[4,9] value="<!-->"
    children[2]: Text[9,17] value=" foo -->"
  children[1]: Paragraph[19,38]
    children[0]: Text[19,23] value="foo "
    children[1]: Html[23,29] value="<!--->"
    children[2]: Text[29,37] value=" foo -->"
```

## prints {"mode":"beautify"}: code

```
foo <!--> foo -->

foo <!---> foo -->

```
