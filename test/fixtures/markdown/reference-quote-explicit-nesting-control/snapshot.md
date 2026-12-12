## tokenizes: tokens

```
enter:block-quote[0,10] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:block-quote-prefix[4,6] exit:block-quote-prefix[4,6] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] exit:block-quote[0,10] end=10
```

## parses: tree

```
Root[0,10]
  children: Blockquote[0,10]
    children[0]: Paragraph[2,4]
      children: Text[2,3] value="a"
    children[1]: Blockquote[6,10]
      children: Paragraph[8,10]
        children: Text[8,9] value="b"
```

## prints {"mode":"beautify"}: code

```
> a
>
> > b
```

## prints {"mode":"copy"}: code

```
> a
> > b

```
