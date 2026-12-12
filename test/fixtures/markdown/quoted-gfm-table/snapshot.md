## tokenizes: tokens

```
enter:block-quote[0,24] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,15] enter:data[10,15] exit:data[10,15] exit:chunk-text[10,15] enter:block-quote-prefix[16,18] exit:block-quote-prefix[16,18] enter:chunk-text[18,23] enter:data[18,23] exit:data[18,23] exit:chunk-text[18,23] exit:block-quote[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Blockquote[0,24]
    children: Paragraph[2,24]
      children[0]: Text[2,7] value="|a|b|"
      children[1]: Text[7,8] value="\n"
      children[2]: Text[10,15] value="|-|-|"
      children[3]: Text[15,16] value="\n"
      children[4]: Text[18,23] value="|1|2|"
```

## prints {"mode":"beautify"}: code

```
> |a|b|
> |-|-|
> |1|2|
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> | a | b |
> | --- | --- |
> | 1 | 2 |
```

## prints {"mode":"copy"}: code

```
> |a|b|
> |-|-|
> |1|2|

```
