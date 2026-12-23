## tokenizes: tokens

```
enter:block-quote[0,11] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:block-quote-prefix[7,8] exit:block-quote-prefix[7,8] enter:block-quote-prefix[9,10] exit:block-quote-prefix[9,10] exit:block-quote[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,14] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] exit:paragraph[12,14] end=14
```

## parses: tree

```
Root[0,14]
  children[0]: Blockquote[0,11]
    children: Html[2,11] value="<!--\n\n\n"
  children[1]: Paragraph[12,14]
    children: Text[12,13] value="b"
```

## prints {"mode":"beautify"}: code

```
> <!--
>
>

b

```
