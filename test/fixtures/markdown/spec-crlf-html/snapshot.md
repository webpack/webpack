## tokenizes: tokens

```
enter:html-flow[0,14] exit:html-flow[0,14] enter:line-ending-blank[14,16] exit:line-ending-blank[14,16] enter:paragraph[16,23] enter:chunk-text[16,21] enter:emphasis[16,21] enter:attention-sequence[16,17] exit:attention-sequence[16,17] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] enter:attention-sequence[20,21] exit:attention-sequence[20,21] exit:emphasis[16,21] exit:chunk-text[16,21] exit:paragraph[16,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Html[0,14] value="<div>\r\n*foo*\r\n"
  children[1]: Paragraph[16,23]
    children: Emphasis[16,21]
      children: Text[17,20] value="bar"
```

## prints {"mode":"beautify"}: code

```
"<div>\r\n*foo*\r\n\n*bar*\n"
```

## prints {"mode":"copy"}: code

```
"<div>\r\n*foo*\r\n\r\n*bar*\r\n"
```
