## tokenizes: tokens

```
enter:block-quote[0,55] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,30] enter:data[2,30] exit:data[2,30] exit:chunk-text[2,30] enter:block-quote-prefix[31,33] exit:block-quote-prefix[31,33] enter:chunk-text[33,34] enter:data[33,34] exit:data[33,34] exit:chunk-text[33,34] enter:block-quote-prefix[35,37] exit:block-quote-prefix[35,37] enter:chunk-text[37,38] enter:data[37,38] exit:data[37,38] exit:chunk-text[37,38] enter:block-quote-prefix[39,41] exit:block-quote-prefix[39,41] enter:chunk-text[41,42] enter:data[41,42] exit:data[41,42] exit:chunk-text[41,42] enter:block-quote-prefix[43,44] exit:block-quote-prefix[43,44] enter:block-quote-prefix[45,47] exit:block-quote-prefix[45,47] enter:chunk-text[47,54] enter:data[47,54] exit:data[47,54] exit:chunk-text[47,54] exit:block-quote[0,55] end=55
```

## parses: tree

```
Root[0,55]
  children: Blockquote[0,55]
    children[0]: Definition[2,31] name="first" value="first" url[11,30]
    children[1]: Heading[33,39] value=2 setext
      children: Text[33,34] value="\""
    children[2]: Paragraph[41,43]
      children: Text[41,42] value="\""
    children[3]: Paragraph[47,55]
      children: LinkReference[47,54] name="first" value="first"
        children: Text[48,53] value="first"
```

## prints {"mode":"beautify"}: code

```
> [first]: https://example.com
>
> "
> ---
>
> "
>
> [first]
```

## prints {"mode":"copy"}: code

```
> [first]: https://example.com
> "
> -
> "
>
> [first]

```
