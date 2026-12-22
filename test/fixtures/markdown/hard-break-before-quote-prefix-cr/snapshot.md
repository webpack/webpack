## tokenizes: tokens

```
enter:block-quote[0,15] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,8] exit:block-quote-prefix[6,8] enter:chunk-text[8,10] enter:data[8,10] exit:data[8,10] exit:chunk-text[8,10] enter:block-quote-prefix[11,13] exit:block-quote-prefix[11,13] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] exit:block-quote[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: Blockquote[0,15]
    children: Paragraph[2,15]
      children[0]: Text[2,3] value="a"
      children[1]: Break[3,6]
      children[2]: Text[8,9] value="b"
      children[3]: Break[9,11]
      children[4]: Text[13,14] value="c"
```

## prints {"mode":"beautify"}: code

```
> a\
> b\
> c
```

## prints {"mode":"copy"}: code

```
> a  \r> b\\\r> c\r
```
