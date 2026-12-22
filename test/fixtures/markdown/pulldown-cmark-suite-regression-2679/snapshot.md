## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:strong[0,6] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,4] enter:data[2,4] exit:data[2,4] exit:chunk-text[2,4] enter:attention-sequence[4,6] exit:attention-sequence[4,6] exit:strong[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:block-quote[8,110] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,13] enter:data[10,13] exit:data[10,13] exit:chunk-text[10,13] enter:block-quote-prefix[14,16] exit:block-quote-prefix[14,16] enter:chunk-text[16,25] enter:data[16,25] exit:data[16,25] exit:chunk-text[16,25] enter:block-quote-prefix[26,28] exit:block-quote-prefix[26,28] enter:chunk-text[28,35] enter:data[28,35] exit:data[28,35] exit:chunk-text[28,35] enter:block-quote-prefix[36,38] exit:block-quote-prefix[36,38] enter:chunk-text[38,53] enter:data[38,42] exit:data[38,42] enter:emphasis[42,45] enter:attention-sequence[42,43] exit:attention-sequence[42,43] enter:chunk-text[43,44] enter:data[43,44] exit:data[43,44] exit:chunk-text[43,44] enter:attention-sequence[44,45] exit:attention-sequence[44,45] exit:emphasis[42,45] enter:data[45,53] exit:data[45,53] exit:chunk-text[38,53] enter:block-quote-prefix[54,56] exit:block-quote-prefix[54,56] enter:chunk-text[56,64] enter:data[56,64] exit:data[56,64] exit:chunk-text[56,64] enter:block-quote-prefix[65,67] exit:block-quote-prefix[65,67] enter:chunk-text[67,101] enter:data[67,101] exit:data[67,101] exit:chunk-text[67,101] enter:block-quote-prefix[102,104] exit:block-quote-prefix[102,104] enter:chunk-text[104,109] enter:data[104,109] exit:data[104,109] exit:chunk-text[104,109] exit:block-quote[8,110] end=110
```

## parses: tree

```
Root[0,110]
  children[0]: Paragraph[0,7]
    children: Strong[0,6]
      children: Text[2,4] value="A:"
  children[1]: Blockquote[8,110]
    children: Paragraph[10,110]
      children[0]: Text[10,13] value="B C"
      children[1]: Text[13,14] value="\n"
      children[2]: Text[16,25] value="I J :x: K"
      children[3]: Text[25,26] value="\n"
      children[4]: Text[28,35] value=":x: L M"
      children[5]: Text[35,36] value="\n"
      children[6]: Text[38,42] value="N O "
      children[7]: Emphasis[42,45] underscore
        children: Text[43,44] value="P"
      children[8]: Text[45,53] value=" Q R. (S"
      children[9]: Text[53,54] value="\n"
      children[10]: Text[56,64] value="T U, V W"
      children[11]: Text[64,65] value="\n"
      children[12]: Text[67,101] value=":x:,:x:,:x:, and :x: but no :x: or"
      children[13]: Text[101,102] value="\n"
      children[14]: Text[104,109] value=":x:.)"
```

## prints {"mode":"beautify"}: code

```
**A:**

> B C
> I J :x: K
> :x: L M
> N O _P_ Q R. (S
> T U, V W
> :x:,:x:,:x:, and :x: but no :x: or
> :x:.)
```

## prints {"mode":"copy"}: code

```
**A:**

> B C
> I J :x: K
> :x: L M
> N O _P_ Q R. (S
> T U, V W
> :x:,:x:,:x:, and :x: but no :x: or
> :x:.)

```
