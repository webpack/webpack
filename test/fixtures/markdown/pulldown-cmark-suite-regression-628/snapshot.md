## tokenizes: tokens

```
enter:block-quote[0,20] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,6] enter:data[2,4] exit:data[2,4] enter:data[4,6] exit:data[4,6] exit:chunk-text[2,6] enter:block-quote-prefix[7,9] exit:block-quote-prefix[7,9] enter:chunk-text[9,19] enter:data[9,19] exit:data[9,19] exit:chunk-text[9,19] exit:block-quote[0,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,29] enter:chunk-text[21,28] enter:data[21,28] exit:data[21,28] exit:chunk-text[21,28] exit:paragraph[21,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Blockquote[0,20]
    children: List[2,20]
      children: ListItem[2,20]
        children: Definition[4,20] name="a b c" value="a\nb c" url[15,19]
  children[1]: Paragraph[21,29]
    children: LinkReference[21,28] name="a b c" value="a b c"
      children: Text[22,27] value="a b c"
```

## prints {"mode":"beautify"}: code

```
> - [a
>   b c]: /foo

[a b c]
```

## prints {"mode":"copy"}: code

```
> - [a
> b c]: /foo

[a b c]

```
