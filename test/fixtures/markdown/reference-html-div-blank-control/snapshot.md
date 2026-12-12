## tokenizes: tokens

```
enter:html-flow[0,8] exit:html-flow[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,14] enter:chunk-text[9,13] enter:data[9,13] exit:data[9,13] exit:chunk-text[9,13] exit:paragraph[9,14] end=14
```

## parses: tree

```
Root[0,14]
  children[0]: Html[0,8] value="<div>\nx\n"
  children[1]: Paragraph[9,14]
    children: Text[9,13] value="text"
```

## prints {"mode":"beautify"}: code

```
<div>
x

text
```

## prints {"mode":"copy"}: code

```
<div>
x

text

```
