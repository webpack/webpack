## tokenizes: tokens

```
enter:block-quote[0,28] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:block-quote-prefix[9,10] exit:block-quote-prefix[9,10] enter:block-quote-prefix[12,14] exit:block-quote-prefix[12,14] enter:chunk-text[14,16] enter:data[14,16] exit:data[14,16] exit:chunk-text[14,16] enter:block-quote-prefix[18,20] exit:block-quote-prefix[18,20] enter:chunk-text[20,26] enter:data[20,26] exit:data[20,26] exit:chunk-text[20,26] exit:block-quote[0,28] end=28
```

## parses: tree

```
Root[0,28]
  children: Blockquote[0,28]
    children[0]: Paragraph[2,9]
      children: LinkReference[2,7] name="a b" value="a b"
        children: Text[3,6] value="a b"
    children[1]: Definition[14,28] name="a b" value="a\nb" url[24,26]
```

## prints {"mode":"beautify"}: code

```
> [a b]
>
> [a
> b]: /u
```

## prints {"mode":"copy"}: code

```
"> [a b]\r\n>\r\n> [a\r\n> b]: /u\r\n"
```
