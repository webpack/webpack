## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:data[0,7] exit:data[0,7] enter:html-text[7,12] exit:html-text[7,12] enter:data[12,17] exit:data[12,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,25] enter:chunk-text[19,24] enter:data[19,24] exit:data[19,24] exit:chunk-text[19,24] exit:paragraph[19,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: Paragraph[0,18]
    children[0]: Text[0,7] value="[foo]: "
    children[1]: Html[7,12] value="<bar>"
    children[2]: Text[12,17] value="(baz)"
  children[1]: Paragraph[19,25]
    children: Text[19,24] value="[foo]"
```

## prints {"mode":"beautify"}: code

```
[foo]: <bar>(baz)

[foo]

```
