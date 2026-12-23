## tokenizes: tokens

```
enter:block-quote[0,16] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,7] exit:block-quote-prefix[6,7] enter:block-quote-prefix[8,9] exit:block-quote-prefix[8,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] exit:block-quote[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: Blockquote[0,16]
    children: List[2,16] spread
      children[0]: ListItem[2,6]
        children: Paragraph[4,6]
          children: Text[4,5] value="a"
      children[1]: ListItem[12,16]
        children: Paragraph[14,16]
          children: Text[14,15] value="b"
```

## prints {"mode":"beautify"}: code

```
> * a
>
> * b
```

## prints {"mode":"copy"}: code

```
> * a
>
>
> * b

```
