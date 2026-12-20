## tokenizes: tokens

```
enter:block-quote[0,6] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:block-quote[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Blockquote[0,6]
    children: Paragraph[2,6]
      children: Text[2,5] value="123"
```

## prints {"mode":"beautify"}: code

```
> 123
```

## prints {"mode":"copy"}: code

```
> 123

```
