## tokenizes: tokens

```
enter:block-quote[0,24] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,15] enter:data[10,15] exit:data[10,15] exit:chunk-text[10,15] enter:block-quote-prefix[16,18] exit:block-quote-prefix[16,18] enter:chunk-text[18,23] enter:data[18,23] exit:data[18,23] exit:chunk-text[18,23] exit:block-quote[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Blockquote[0,24]
    children: Paragraph[2,24]
      children: Text[2,23] value="|a|b|\n|-|-|\n|1|2|"
```

## prints {"mode":"minify"}: code

```
> \|a\|b\|
> \|\-\|\-\|
> \|1\|2\|
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
> | a | b |
> | --- | --- |
> | 1 | 2 |
```

## prints {"mode":"beautify"}: code

```
> \|a\|b\|
> \|\-\|\-\|
> \|1\|2\|
```
