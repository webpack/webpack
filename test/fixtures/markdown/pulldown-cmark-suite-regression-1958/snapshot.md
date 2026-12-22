## tokenizes: tokens

```
enter:block-quote[0,59] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,30] enter:data[2,30] exit:data[2,30] exit:chunk-text[2,30] enter:block-quote-prefix[31,33] exit:block-quote-prefix[31,33] enter:chunk-text[33,34] enter:data[33,34] exit:data[33,34] exit:chunk-text[33,34] enter:block-quote-prefix[35,37] exit:block-quote-prefix[35,37] enter:chunk-text[37,42] enter:data[37,42] exit:data[37,42] exit:chunk-text[37,42] enter:block-quote-prefix[43,45] exit:block-quote-prefix[43,45] enter:chunk-text[45,46] enter:data[45,46] exit:data[45,46] exit:chunk-text[45,46] enter:block-quote-prefix[47,48] exit:block-quote-prefix[47,48] enter:block-quote-prefix[49,51] exit:block-quote-prefix[49,51] enter:chunk-text[51,58] enter:data[51,58] exit:data[51,58] exit:chunk-text[51,58] exit:block-quote[0,59] end=59
```

## parses: tree

```
Root[0,59]
  children: Blockquote[0,59]
    children[0]: Definition[2,47] name="first" value="first" url[11,30] title[34,45]
    children[1]: Paragraph[51,59]
      children: LinkReference[51,58] name="first" value="first"
        children: Text[52,57] value="first"
```

## prints {"mode":"beautify"}: code

```
> [first]: https://example.com "&#10;-&#10;"
>
> [first]
```

## prints {"mode":"copy"}: code

```
> [first]: https://example.com
> "
>     -
> "
>
> [first]

```
