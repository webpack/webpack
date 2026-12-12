## tokenizes: tokens

```
enter:block-quote[0,20] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] enter:block-quote-prefix[12,13] exit:block-quote-prefix[12,13] enter:block-quote-prefix[14,16] exit:block-quote-prefix[14,16] enter:chunk-text[16,19] enter:data[16,19] exit:data[16,19] exit:chunk-text[16,19] exit:block-quote[0,20] end=20
```

## parses: tree

```
Root[0,20]
  children: Blockquote[0,20]
    children[0]: Definition[2,12] name="a" value="a" url[7,11]
    children[1]: Paragraph[16,20]
      children: LinkReference[16,19] name="a" value="a"
        children: Text[17,18] value="a"
```

## prints {"mode":"beautify"}: code

```
> [a]: /url
>
> [a]
```

## prints {"mode":"copy"}: code

```
>	[a]: /url
>
> [a]

```
