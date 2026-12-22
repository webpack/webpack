## tokenizes: tokens

```
enter:block-quote[0,4] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:block-quote[0,4] enter:paragraph[4,6] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] exit:paragraph[4,6] end=6
```

## parses: tree

```
Root[0,6]
  children[0]: Blockquote[0,4]
  children[1]: Paragraph[4,6]
    children: Text[4,5] value="b"
```

## prints {"mode":"beautify"}: code

```
>

b
```

## prints {"mode":"copy"}: code

```
>  
b

```
