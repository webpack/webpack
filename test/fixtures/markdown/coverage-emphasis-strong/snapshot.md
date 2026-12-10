## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:emphasis[0,3] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] enter:attention-sequence[2,3] exit:attention-sequence[2,3] exit:emphasis[0,3] enter:data[3,8] exit:data[3,8] enter:strong[8,13] enter:attention-sequence[8,10] exit:attention-sequence[8,10] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] enter:attention-sequence[11,13] exit:attention-sequence[11,13] exit:strong[8,13] exit:chunk-text[0,13] exit:paragraph[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: Paragraph[0,14]
    children[0]: Emphasis[0,3]
      children: Text[1,2] value="a"
    children[1]: Text[3,8] value=" and "
    children[2]: Strong[8,13]
      children: Text[10,11] value="b"
```

## prints {"mode":"minify"}: code

```
*a* and **b**
```

## prints {"mode":"beautify"}: code

```
*a* and **b**
```
