## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,1] exit:data[0,1] enter:data[1,5] exit:data[1,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,18] enter:chunk-text[7,17] enter:data[7,17] exit:data[7,17] exit:chunk-text[7,17] exit:paragraph[7,18] enter:block-quote[18,27] enter:block-quote-prefix[18,20] exit:block-quote-prefix[18,20] enter:chunk-text[20,26] enter:data[20,26] exit:data[20,26] exit:chunk-text[20,26] exit:block-quote[18,27] end=27
```

## parses: tree

```
Root[0,27]
  children[0]: Paragraph[0,6]
    children[0]: Text[0,1] value="a"
    children[1]: LinkReference[1,5] name="^1" value="^1"
      children: Text[2,4] value="^1"
  children[1]: Definition[7,15] name="^1" value="^1" url[13,14]
  children[2]: Paragraph[15,18]
    children: Text[15,17] value="1."
  children[3]: Blockquote[18,27]
    children: Html[20,27] value="<!-- c\n"
```

## prints {"mode":"beautify"}: code

```
a[^1]

[^1]: b

1\.

> <!-- c

```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
a[^1]

[^1]: b

1. 

> <!-- c

```

## prints {"mode":"copy"}: code

```
a[^1]

[^1]: b
1.
> <!-- c

```
