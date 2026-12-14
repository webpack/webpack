## tokenizes: tokens

```
enter:block-quote[0,39] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,18] enter:data[2,18] exit:data[2,18] exit:chunk-text[2,18] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,30] enter:data[21,30] exit:data[21,30] exit:chunk-text[21,30] enter:block-quote-prefix[31,32] exit:block-quote-prefix[31,32] enter:block-quote-prefix[33,35] exit:block-quote-prefix[33,35] enter:chunk-text[35,38] enter:data[35,38] exit:data[35,38] exit:chunk-text[35,38] exit:block-quote[0,39] end=39
```

## parses: tree

```
Root[0,39]
  children: Blockquote[0,39]
    children[0]: Paragraph[2,19]
      children: Text[2,18] value="[z]: /url \"first"
    children[1]: Blockquote[21,31]
      children: Paragraph[23,31]
        children: Text[23,30] value="second\""
    children[2]: Paragraph[35,39]
      children: Text[35,38] value="[z]"
```

## prints {"mode":"beautify"}: code

```
> [z]: /url "first
>
> > second"
>
> [z]
```

## prints {"mode":"copy"}: code

```
> [z]: /url "first
> > second"
>
> [z]

```
