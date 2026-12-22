## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,6] exit:data[0,6] enter:html-text[6,11] exit:html-text[6,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,30] enter:chunk-text[13,29] enter:data[13,19] exit:data[13,19] enter:html-text[19,29] exit:html-text[19,29] exit:chunk-text[13,29] exit:paragraph[13,30] end=30
```

## parses: tree

```
Root[0,30]
  children[0]: Paragraph[0,12]
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="\n"
    children[2]: Html[6,11] value="<div>"
  children[1]: Paragraph[13,30]
    children[0]: Text[13,14] value="b"
    children[1]: Text[14,15] value="\n"
    children[2]: Html[19,29] value="<!-- c -->"
```

## prints {"mode":"beautify"}: code

```
a
    <div>

b
    <!-- c -->

```
