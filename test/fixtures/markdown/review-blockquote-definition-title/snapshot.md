## tokenizes: tokens

```
enter:block-quote[0,37] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,18] enter:data[2,18] exit:data[2,18] exit:chunk-text[2,18] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,28] enter:data[21,28] exit:data[21,28] exit:chunk-text[21,28] enter:block-quote-prefix[29,30] exit:block-quote-prefix[29,30] enter:block-quote-prefix[31,33] exit:block-quote-prefix[31,33] enter:chunk-text[33,36] enter:data[33,36] exit:data[33,36] exit:chunk-text[33,36] exit:block-quote[0,37] end=37
```

## parses: tree

```
Root[0,37]
  children: Blockquote[0,37]
    children[0]: Definition[2,29] name="x" value="x" url[7,11] title[13,27]
    children[1]: Paragraph[33,37]
      children: LinkReference[33,36] name="x" value="x"
        children: Text[34,35] value="x"
```

## prints {"mode":"beautify"}: code

```
> [x]: /url "first&#10;second"
>
> [x]
```

## prints {"mode":"copy"}: code

```
> [x]: /url "first
> second"
>
> [x]

```
