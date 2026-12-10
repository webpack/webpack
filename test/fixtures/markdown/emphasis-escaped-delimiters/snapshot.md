## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:emphasis[0,4] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,3] enter:data[1,3] exit:data[1,3] exit:chunk-text[1,3] enter:attention-sequence[3,4] exit:attention-sequence[3,4] exit:emphasis[0,4] enter:data[4,7] exit:data[4,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,22] enter:chunk-text[9,21] enter:strong[9,16] enter:attention-sequence[9,11] exit:attention-sequence[9,11] enter:chunk-text[11,14] enter:data[11,13] exit:data[11,13] enter:data[13,14] exit:data[13,14] exit:chunk-text[11,14] enter:attention-sequence[14,16] exit:attention-sequence[14,16] exit:strong[9,16] enter:data[16,17] exit:data[16,17] enter:data[17,21] exit:data[17,21] exit:chunk-text[9,21] exit:paragraph[9,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Paragraph[0,8]
    children: Emphasis[0,7]
      children[0]: Text[1,2] value="a"
      children[1]: Text[2,4] value="*"
      children[2]: Text[4,6] value=" b"
  children[1]: Paragraph[9,22]
    children: Strong[9,21]
      children[0]: Text[11,13] value="a "
      children[1]: InlineCode[13,17] value="**"
      children[2]: Text[17,19] value=" b"
```

## prints {"mode":"minify"}: code

```
*a\* b*

**a `**` b**
```

## prints {"mode":"beautify"}: code

```
*a\* b*

**a `**` b**
```
