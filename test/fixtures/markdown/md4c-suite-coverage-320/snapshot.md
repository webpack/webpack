## tokenizes: tokens

```
enter:html-flow[0,8] exit:html-flow[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:paragraph[10,16] enter:chunk-text[10,15] enter:data[10,15] exit:data[10,15] exit:chunk-text[10,15] exit:paragraph[10,16] end=16
```

## parses: tree

```
Root[0,16]
  children[0]: Html[0,8] value="<div>\nx\n"
  children[1]: Paragraph[10,16]
    children: Text[10,15] value="after"
```

## prints {"mode":"beautify"}: code

```
<div>
x

after

```

## prints {"mode":"copy"}: code

```
<div>
x


after

```
