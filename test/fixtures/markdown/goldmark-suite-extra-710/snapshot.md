## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,2] exit:data[0,2] enter:html-text[2,12] exit:html-text[2,12] enter:data[12,14] exit:data[12,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,29] enter:chunk-text[16,28] enter:data[16,18] exit:data[16,18] enter:html-text[18,28] exit:html-text[18,28] exit:chunk-text[16,28] exit:paragraph[16,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Paragraph[0,15]
    children[0]: Text[0,2] value="a "
    children[1]: Html[2,12] value="<!-- b -->"
    children[2]: Text[12,14] value=" c"
  children[1]: Paragraph[16,29]
    children[0]: Text[16,18] value="a "
    children[1]: Html[18,28] value="<!-- b -->"
```

## prints {"mode":"beautify"}: code

```
a <!-- b --> c

a <!-- b -->

```
