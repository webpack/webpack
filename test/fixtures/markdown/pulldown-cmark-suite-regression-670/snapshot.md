## tokenizes: tokens

```
enter:block-quote[0,22] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,9] enter:data[2,3] exit:data[2,3] enter:data[3,4] exit:data[3,4] enter:data[4,9] exit:data[4,9] exit:chunk-text[2,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,21] enter:data[12,19] exit:data[12,19] enter:data[19,20] exit:data[19,20] enter:data[20,21] exit:data[20,21] exit:chunk-text[12,21] exit:block-quote[0,22] enter:line-ending-blank[22,23] exit:line-ending-blank[22,23] enter:paragraph[23,62] enter:chunk-text[23,61] enter:data[23,24] exit:data[23,24] enter:code-text[24,39] enter:code-text-sequence[24,25] exit:code-text-sequence[24,25] enter:code-text-data[25,38] exit:code-text-data[25,38] enter:code-text-sequence[38,39] exit:code-text-sequence[38,39] exit:code-text[24,39] enter:data[39,61] exit:data[39,61] exit:chunk-text[23,61] exit:paragraph[23,62] end=62
```

## parses: tree

```
Root[0,62]
  children[0]: Blockquote[0,22]
    children: Paragraph[2,22]
      children: LinkReference[2,21] name="`cargo package`" value="`cargo\npackage`"
        children: InlineCode[3,20] value="cargo package"
  children[1]: Definition[23,62] name="`cargo package`" value="`cargo package`" url[42,61]
```

## prints {"mode":"beautify"}: code

```
> [`cargo package`][`cargo
> package`]

[`cargo package`]: https://example.com
```

## prints {"mode":"copy"}: code

```
> [`cargo
> package`]

[`cargo package`]: https://example.com

```
