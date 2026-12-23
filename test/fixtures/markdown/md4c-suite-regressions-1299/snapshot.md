## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:block-quote[4,15] enter:block-quote-prefix[4,5] exit:block-quote-prefix[4,5] enter:chunk-text[5,11] enter:data[5,11] exit:data[5,11] exit:chunk-text[5,11] enter:block-quote-prefix[12,13] exit:block-quote-prefix[12,13] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] exit:block-quote[4,15] end=15
```

## parses: tree

```
Root[0,15]
  children[0]: Paragraph[0,4]
    children: Text[0,3] value="foo"
  children[1]: Blockquote[4,15]
    children: Heading[5,15] value=2 setext
      children: Text[5,11] value="[!tip]"
```

## prints {"mode":"beautify"}: code

```
foo

> [!tip]
> ---
```

## prints {"mode":"copy"}: code

```
foo
>[!tip]
>-

```
