## tokenizes: tokens

```
enter:block-quote[0,24] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:block-quote-prefix[6,7] exit:block-quote-prefix[6,7] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,15] enter:data[10,15] exit:data[10,15] exit:chunk-text[10,15] enter:block-quote-prefix[16,17] exit:block-quote-prefix[16,17] enter:block-quote-prefix[18,20] exit:block-quote-prefix[18,20] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] exit:block-quote[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Blockquote[0,24]
    children[0]: Paragraph[2,6]
      children: Text[2,5] value="foo"
    children[1]: Blockquote[10,16]
      children: Paragraph[12,16]
        children: Text[12,15] value="bar"
    children[2]: Paragraph[20,24]
      children: Text[20,23] value="foo"
```

## prints {"mode":"beautify"}: code

```
> foo
>
> > bar
>
> foo
```

## prints {"mode":"copy"}: code

```
> foo
>
> > bar
>
> foo

```
