## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:data[0,7] exit:data[0,7] enter:emphasis[7,10] enter:attention-sequence[7,8] exit:attention-sequence[7,8] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] enter:attention-sequence[9,10] exit:attention-sequence[9,10] exit:emphasis[7,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children[0]: Text[0,2] value="*a"
    children[1]: Text[2,7] value="\\"
    children[2]: Emphasis[7,10]
      children: Text[8,9] value="b"
```

## prints {"mode":"beautify"}: code

```
*a&#92;*b*
```

## prints {"mode":"copy"}: code

```
*a&#92;*b*

```
