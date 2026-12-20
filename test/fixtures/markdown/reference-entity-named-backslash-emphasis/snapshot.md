## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,8] exit:data[0,8] enter:emphasis[8,11] enter:attention-sequence[8,9] exit:attention-sequence[8,9] enter:chunk-text[9,10] enter:data[9,10] exit:data[9,10] exit:chunk-text[9,10] enter:attention-sequence[10,11] exit:attention-sequence[10,11] exit:emphasis[8,11] exit:chunk-text[0,11] exit:paragraph[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Paragraph[0,12]
    children[0]: Text[0,2] value="*a"
    children[1]: Text[2,8] value="\\"
    children[2]: Emphasis[8,11]
      children: Text[9,10] value="b"
```

## prints {"mode":"beautify"}: code

```
*a&bsol;*b*
```

## prints {"mode":"copy"}: code

```
*a&bsol;*b*

```
