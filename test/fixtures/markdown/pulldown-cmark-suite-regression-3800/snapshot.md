## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:block-quote[5,19] enter:block-quote-prefix[5,7] exit:block-quote-prefix[5,7] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] enter:block-quote-prefix[9,11] exit:block-quote-prefix[9,11] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] exit:block-quote[5,19] end=19
```

## parses: tree

```
Root[0,19]
  children[0]: Paragraph[0,5]
    children: Text[0,4] value="x  2"
  children[1]: Blockquote[5,19]
    children: Heading[7,19] value=2 setext
      children[0]: Text[7,8] value="x"
      children[1]: Text[8,9] value="\n"
      children[2]: Text[12,14] value="{}"
```

## prints {"mode":"beautify"}: code

```
x  2

> x
> {}
> ---
```

## prints {"mode":"copy"}: code

```
x  2
> x
>  {}
> -

```
