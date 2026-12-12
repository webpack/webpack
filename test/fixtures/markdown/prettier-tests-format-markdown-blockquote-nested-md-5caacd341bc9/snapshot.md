## tokenizes: tokens

```
enter:block-quote[0,8] enter:block-quote-prefix[0,1] exit:block-quote-prefix[0,1] enter:chunk-text[1,7] enter:data[1,7] exit:data[1,7] exit:chunk-text[1,7] exit:block-quote[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Blockquote[0,8]
    children: Blockquote[1,8]
      children: Blockquote[2,8]
        children: Paragraph[4,8]
          children: Text[4,7] value="123"
```

## prints {"mode":"beautify"}: code

```
> > > 123
```

## prints {"mode":"copy"}: code

```
>>> 123

```
