## tokenizes: tokens

```
enter:block-quote[0,8] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:block-quote-prefix[4,6] exit:block-quote-prefix[4,6] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] exit:block-quote[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Blockquote[0,8]
    children: Paragraph[2,8]
      children: Text[2,7] value="a\nb"
```

## prints {"mode":"minify"}: code

```
> a
> b
```

## prints {"mode":"beautify"}: code

```
> a
> b
```
