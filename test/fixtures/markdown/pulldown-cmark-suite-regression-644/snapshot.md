## tokenizes: tokens

```
enter:paragraph[0,3] enter:chunk-text[0,2] enter:data[0,2] exit:data[0,2] exit:chunk-text[0,2] exit:paragraph[0,3] enter:block-quote[3,14] enter:block-quote-prefix[3,5] exit:block-quote-prefix[3,5] enter:chunk-text[5,13] enter:data[5,13] exit:data[5,13] exit:chunk-text[5,13] exit:block-quote[3,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,29] enter:chunk-text[15,28] enter:data[15,21] exit:data[15,21] enter:data[21,28] exit:data[21,28] exit:chunk-text[15,28] exit:paragraph[15,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: Definition[0,14] name="a > b" value="a\n> b" url[9,13]
  children[1]: Paragraph[15,29]
    children[0]: Text[15,21] value="[a b] "
    children[1]: LinkReference[21,28] name="a > b" value="a > b"
      children: Text[22,27] value="a > b"
```

## prints {"mode":"beautify"}: code

```
[a
> b]: /foo

[a b] [a > b]
```

## prints {"mode":"copy"}: code

```
[a
> b]: /foo

[a b] [a > b]

```
