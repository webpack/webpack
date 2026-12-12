## tokenizes: tokens

```
enter:block-quote[0,9] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:block-quote-prefix[5,7] exit:block-quote-prefix[5,7] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] exit:block-quote[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children[0]: Blockquote[0,4]
    children: Paragraph[2,4]
      children: Text[2,3] value="a"
  children[1]: Blockquote[5,9]
    children: Paragraph[7,9]
      children: Text[7,8] value="b"
```

## prints {"mode":"beautify"}: code

```
> a

> b
```

## prints {"mode":"copy"}: code

```
> a

> b

```
