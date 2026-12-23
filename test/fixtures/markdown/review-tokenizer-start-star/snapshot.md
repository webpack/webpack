## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,5] end=5
```

## parses: tree

```
Root[0,5]
  children: Paragraph[0,5]
    children: Text[0,5] value="x*.a*"
```

## prints {"mode":"beautify"}: code

```
x*.a*
```

## parses {"entry":"tokenize","pos":1}: tokens

```
enter:paragraph[1,5] enter:chunk-text[1,5] enter:emphasis[1,5] enter:attention-sequence[1,2] exit:attention-sequence[1,2] enter:chunk-text[2,4] enter:data[2,4] exit:data[2,4] exit:chunk-text[2,4] enter:attention-sequence[4,5] exit:attention-sequence[4,5] exit:emphasis[1,5] exit:chunk-text[1,5] exit:paragraph[1,5] end=5
```
