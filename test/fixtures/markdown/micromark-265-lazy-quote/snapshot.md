## tokenizes: tokens

```
length 818, sha256 41a0683b81c94557
enter:block-quote[0,20] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[4,5] enter:data[4,5] exit:
…
14,15] enter:chunk-text[16,17] enter:data[16,17] exit:data[16,17] exit:chunk-text[16,17] enter:chunk-text[18,19] enter:data[18,19] exit:data[18,19] exit:chunk-text[18,19] exit:block-quote[0,20] end=20
```

## parses: tree

```
length 766, sha256 395ad273d3a13ab5
Root[0,20]
  children: Blockquote[0,20]
    children: Paragraph[2,20]
      children[0]: Text[2,3] value="a"
      children[1]: Text[3,4] value="\n"
      children[2]: Text[4,5] value="a"
      childr
…
ren[12]: Text[14,15] value="a"
      children[13]: Text[15,16] value="\n"
      children[14]: Text[16,17] value="a"
      children[15]: Text[17,18] value="\n"
      children[16]: Text[18,19] value="a"
```

## prints {"mode":"beautify"}: code

```
> a
> a
> a
> a
> a
> a
> a
> a
> a
```

## prints {"mode":"copy"}: code

```
> a
a
a
a
a
a
a
a
a

```
