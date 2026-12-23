## tokenizes: tokens

```
enter:html-flow[0,8] exit:html-flow[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,11] enter:chunk-text[9,10] enter:data[9,10] exit:data[9,10] exit:chunk-text[9,10] exit:paragraph[9,11] end=11
```

## parses: tree

```
Root[0,11]
  children[0]: Html[0,8] value=" <!a\nb>\n"
  children[1]: Paragraph[9,11]
    children: Text[9,10] value="c"
```

## prints {"mode":"beautify"}: code

```
 <!a
b>

c

```
