## tokenizes: tokens

```
enter:paragraph[0,48] enter:chunk-text[0,47] enter:strong[0,35] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,33] enter:data[2,6] exit:data[2,6] enter:code-text[6,9] enter:code-text-sequence[6,7] exit:code-text-sequence[6,7] enter:code-text-data[7,8] exit:code-text-data[7,8] enter:code-text-sequence[8,9] exit:code-text-sequence[8,9] exit:code-text[6,9] enter:data[9,14] exit:data[9,14] enter:emphasis[14,23] enter:attention-sequence[14,15] exit:attention-sequence[14,15] enter:chunk-text[15,22] enter:data[15,19] exit:data[15,19] enter:code-text[19,22] enter:code-text-sequence[19,20] exit:code-text-sequence[19,20] enter:code-text-data[20,21] exit:code-text-data[20,21] enter:code-text-sequence[21,22] exit:code-text-sequence[21,22] exit:code-text[19,22] exit:chunk-text[15,22] enter:attention-sequence[22,23] exit:attention-sequence[22,23] exit:emphasis[14,23] enter:data[23,30] exit:data[23,30] enter:code-text[30,33] enter:code-text-sequence[30,31] exit:code-text-sequence[30,31] enter:code-text-data[31,32] exit:code-text-data[31,32] enter:code-text-sequence[32,33] exit:code-text-sequence[32,33] exit:code-text[30,33] exit:chunk-text[2,33] enter:attention-sequence[33,35] exit:attention-sequence[33,35] exit:strong[0,35] enter:data[35,41] exit:data[35,41] enter:code-text[41,47] enter:code-text-sequence[41,42] exit:code-text-sequence[41,42] enter:code-text-data[42,46] exit:code-text-data[42,46] enter:code-text-sequence[46,47] exit:code-text-sequence[46,47] exit:code-text[41,47] exit:chunk-text[0,47] exit:paragraph[0,48] end=48
```

## parses: tree

```
Root[0,48]
  children: Paragraph[0,48]
    children[0]: Strong[0,35]
      children[0]: Text[2,6] value="one "
      children[1]: InlineCode[6,9] value="a"
      children[2]: Text[9,14] value=" and "
      children[3]: Emphasis[14,23]
        children[0]: Text[15,19] value="two "
        children[1]: InlineCode[19,22] value="b"
      children[4]: Text[23,30] value=" three "
      children[5]: InlineCode[30,33] value="c"
    children[1]: Text[35,41] value=" then "
    children[2]: InlineCode[41,47] value="tail"
```

## prints {"mode":"beautify"}: code

```
**one `a` and *two `b`* three `c`** then `tail`
```

## prints {"mode":"copy"}: code

```
**one `a` and *two `b`* three `c`** then `tail`

```
