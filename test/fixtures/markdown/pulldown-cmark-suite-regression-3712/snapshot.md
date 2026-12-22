## tokenizes: tokens

```
enter:block-quote[0,17] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,16] enter:character-escape[12,14] exit:character-escape[12,14] enter:data[14,16] exit:data[14,16] exit:chunk-text[12,16] exit:block-quote[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Blockquote[0,17]
    children: Paragraph[2,17]
      children: Link[2,16] url[6,7] title[9,14]
        children: Text[3,4] value="a"
```

## prints {"mode":"beautify"}: code

```
> [a](b "&#10;)")
```

## prints {"mode":"copy"}: code

```
> [a](b (
> \)))

```
