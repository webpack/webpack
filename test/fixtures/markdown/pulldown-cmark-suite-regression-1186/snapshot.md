## tokenizes: tokens

```
enter:block-quote[0,7] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,4] enter:data[2,4] exit:data[2,4] exit:chunk-text[2,4] enter:block-quote-prefix[5,6] exit:block-quote-prefix[5,6] exit:block-quote[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: Blockquote[0,7]
    children: Paragraph[2,5]
      children: Text[2,4] value="a\\"
```

## prints {"mode":"beautify"}: code

```
> a\
```

## prints {"mode":"copy"}: code

```
> a\
>

```
