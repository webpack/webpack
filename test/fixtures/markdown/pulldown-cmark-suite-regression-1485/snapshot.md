## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,1] exit:data[0,1] enter:emphasis[1,13] enter:attention-sequence[1,2] exit:attention-sequence[1,2] enter:chunk-text[2,12] enter:data[2,6] exit:data[2,6] enter:emphasis[6,12] enter:attention-sequence[6,7] exit:attention-sequence[6,7] enter:chunk-text[7,11] enter:emphasis[7,10] enter:attention-sequence[7,8] exit:attention-sequence[7,8] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] enter:attention-sequence[9,10] exit:attention-sequence[9,10] exit:emphasis[7,10] enter:data[10,11] exit:data[10,11] exit:chunk-text[7,11] enter:attention-sequence[11,12] exit:attention-sequence[11,12] exit:emphasis[6,12] exit:chunk-text[2,12] enter:attention-sequence[12,13] exit:attention-sequence[12,13] exit:emphasis[1,13] enter:data[13,14] exit:data[13,14] exit:chunk-text[0,14] exit:paragraph[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: Paragraph[0,15]
    children[0]: Text[0,1] value="*"
    children[1]: Emphasis[1,13]
      children[0]: Text[2,6] value="a.*."
      children[1]: Emphasis[6,12]
        children[0]: Emphasis[7,10]
          children: Text[8,9] value="a"
        children[1]: Text[10,11] value="."
    children[2]: Text[13,14] value="."
```

## prints {"mode":"beautify"}: code

```
**a.*.**a*.**.
```

## prints {"mode":"copy"}: code

```
**a.*.**a*.**.

```
