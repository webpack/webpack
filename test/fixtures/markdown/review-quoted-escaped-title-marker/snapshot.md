## tokenizes: tokens

```
enter:block-quote[0,40] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,18] enter:data[2,18] exit:data[2,18] exit:chunk-text[2,18] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,31] enter:character-escape[21,23] exit:character-escape[21,23] enter:data[23,31] exit:data[23,31] exit:chunk-text[21,31] enter:block-quote-prefix[32,33] exit:block-quote-prefix[32,33] enter:block-quote-prefix[34,36] exit:block-quote-prefix[34,36] enter:chunk-text[36,39] enter:data[36,39] exit:data[36,39] exit:chunk-text[36,39] exit:block-quote[0,40] end=40
```

## parses: tree

```
Root[0,40]
  children: Blockquote[0,40]
    children[0]: Definition[2,32] name="z" value="z" url[7,11] title[13,30]
    children[1]: Paragraph[36,40]
      children: LinkReference[36,39] name="z" value="z"
        children: Text[37,38] value="z"
```

## prints {"mode":"beautify"}: code

```
> [z]: /url "first&#10;> second"
>
> [z]
```

## prints {"mode":"copy"}: code

```
> [z]: /url "first
> \> second"
>
> [z]

```
