## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,2] exit:data[0,2] enter:emphasis[2,10] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,9] enter:data[3,9] exit:data[3,9] exit:chunk-text[3,9] enter:attention-sequence[9,10] exit:attention-sequence[9,10] exit:emphasis[2,10] enter:data[10,16] exit:data[10,16] exit:chunk-text[0,16] exit:paragraph[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Paragraph[0,17]
    children: Text[0,16] value="5 * 10\na * b * c"
```

## prints {"mode":"beautify"}: code

```
5 * 10
a * b * c
```
