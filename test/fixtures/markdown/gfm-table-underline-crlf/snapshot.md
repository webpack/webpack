## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,15] enter:data[0,15] exit:data[0,15] exit:chunk-text[0,15] exit:paragraph[0,17] enter:line-ending-blank[17,19] exit:line-ending-blank[17,19] enter:block-quote[19,35] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] enter:chunk-text[26,33] enter:data[26,33] exit:data[26,33] exit:chunk-text[26,33] exit:block-quote[19,35] end=35
```

## parses: tree

```
Root[0,35]
  children[0]: Paragraph[0,17]
    children[0]: Text[0,3] value="|a|"
    children[1]: Text[3,5] value="\n"
    children[2]: Text[9,12] value="|-|"
    children[3]: Text[12,14] value="\n"
    children[4]: Text[14,15] value="b"
  children[1]: Blockquote[19,35]
    children: Paragraph[21,35]
      children[0]: Text[21,24] value="|a|"
      children[1]: Text[24,26] value="\n"
      children[2]: Text[30,33] value="|-|"
```

## prints {"mode":"beautify"}: code

```
|a|\r
|-|\r
b

> |a|\r
> |-|
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
|a|\r
    |-|\r
b

> |a|\r
>     |-|
```

## prints {"mode":"copy"}: code

```
|a|\r
    |-|\r
b\r
\r
> |a|\r
    |-|\r

```
