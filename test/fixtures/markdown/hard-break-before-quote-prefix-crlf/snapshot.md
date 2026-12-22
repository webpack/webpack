## tokenizes: tokens

```
enter:block-quote[0,18] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[7,9] exit:block-quote-prefix[7,9] enter:chunk-text[9,11] enter:data[9,11] exit:data[9,11] exit:chunk-text[9,11] enter:block-quote-prefix[13,15] exit:block-quote-prefix[13,15] enter:chunk-text[15,16] enter:data[15,16] exit:data[15,16] exit:chunk-text[15,16] exit:block-quote[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: Blockquote[0,18]
    children: Paragraph[2,18]
      children[0]: Text[2,3] value="a"
      children[1]: Break[3,7]
      children[2]: Text[9,10] value="b"
      children[3]: Break[10,13]
      children[4]: Text[15,16] value="c"
```

## prints {"mode":"beautify"}: code

```
> a\
> b\
> c
```

## prints {"mode":"copy"}: code

```
> a  \r
> b\\\r
> c\r

```
