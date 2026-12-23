## tokenizes: tokens

```
enter:block-quote[0,27] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:block-quote-prefix[7,9] exit:block-quote-prefix[7,9] enter:chunk-text[9,10] enter:data[9,10] exit:data[9,10] exit:chunk-text[9,10] enter:block-quote-prefix[11,12] exit:block-quote-prefix[11,12] enter:block-quote-prefix[13,15] exit:block-quote-prefix[13,15] enter:chunk-text[15,16] enter:data[15,16] exit:data[15,16] exit:chunk-text[15,16] enter:block-quote-prefix[17,19] exit:block-quote-prefix[17,19] enter:chunk-text[19,22] enter:data[19,22] exit:data[19,22] exit:chunk-text[19,22] enter:block-quote-prefix[23,25] exit:block-quote-prefix[23,25] enter:chunk-text[25,26] enter:data[25,26] exit:data[25,26] exit:chunk-text[25,26] exit:block-quote[0,27] end=27
```

## parses: tree

```
Root[0,27]
  children: Blockquote[0,27]
    children[0]: Html[2,23] value="<!--\na\n\nb\n-->\n"
    children[1]: Paragraph[25,27]
      children: Text[25,26] value="c"
```

## prints {"mode":"beautify"}: code

```
> <!--
> a
>
> b
> -->
>
> c

```

## prints {"mode":"copy"}: code

```
> <!--
> a
>
> b
> -->
> c

```
