## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] exit:paragraph[0,4] end=4
```

## parses: tree

```
Root[0,4]
  children: Paragraph[0,4]
    children: Text[0,4] value="x_a_"
```

## prints {"mode":"beautify"}: code

```
x_a_
```

## parses {"entry":"tokenize","pos":1}: tokens

```
enter:paragraph[1,4] enter:chunk-text[1,4] enter:emphasis[1,4] enter:attention-sequence[1,2] exit:attention-sequence[1,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:attention-sequence[3,4] exit:attention-sequence[3,4] exit:emphasis[1,4] exit:chunk-text[1,4] exit:paragraph[1,4] end=4
```
