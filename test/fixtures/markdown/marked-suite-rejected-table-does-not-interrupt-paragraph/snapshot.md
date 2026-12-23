## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:data[0,11] exit:data[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,22] enter:chunk-text[13,21] enter:data[13,21] exit:data[13,21] exit:chunk-text[13,21] exit:paragraph[13,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:block-quote[23,41] enter:block-quote-prefix[23,25] exit:block-quote-prefix[23,25] enter:chunk-text[25,26] enter:data[25,26] exit:data[25,26] exit:chunk-text[25,26] enter:block-quote-prefix[27,29] exit:block-quote-prefix[27,29] enter:chunk-text[29,32] enter:data[29,32] exit:data[29,32] exit:chunk-text[29,32] enter:block-quote-prefix[33,35] exit:block-quote-prefix[33,35] enter:chunk-text[35,40] enter:data[35,40] exit:data[35,40] exit:chunk-text[35,40] exit:block-quote[23,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:paragraph[42,52] enter:chunk-text[42,51] enter:data[42,51] exit:data[42,51] exit:chunk-text[42,51] exit:paragraph[42,52] end=52
```

## parses: tree

```
Root[0,52]
  children[0]: Paragraph[0,12]
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[2,5] value="b|c"
    children[3]: Text[5,6] value="\n"
    children[4]: Text[6,11] value="-|-|-"
  children[1]: Paragraph[13,22]
    children[0]: Text[13,14] value="a"
    children[1]: Text[14,15] value="\n"
    children[2]: Text[15,16] value="|"
    children[3]: Text[16,17] value="\n"
    children[4]: Text[17,21] value="|---"
  children[2]: Blockquote[23,41]
    children: Paragraph[25,41]
      children[0]: Text[25,26] value="a"
      children[1]: Text[26,27] value="\n"
      children[2]: Text[29,32] value="b|c"
      children[3]: Text[32,33] value="\n"
      children[4]: Text[35,40] value="-|-|-"
  children[3]: Paragraph[42,52]
    children[0]: Text[42,43] value="a"
    children[1]: Text[43,44] value="\n"
    children[2]: Text[44,47] value="b|c"
    children[3]: Text[47,48] value="\n"
    children[4]: Text[48,51] value="-|-"
```

## prints {"mode":"beautify"}: code

```
a
b|c
-|-|-

a
|
|---

> a
> b|c
> -|-|-

a
b|c
-|-
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
a
b|c
    -|-|-

a
|
    |---

> a
> b|c
>     -|-|-

a

| b | c |
| --- | --- |
```

## prints {"mode":"copy"}: code

```
a
b|c
-|-|-

a
|
|---

> a
> b|c
> -|-|-

a
b|c
-|-

```
