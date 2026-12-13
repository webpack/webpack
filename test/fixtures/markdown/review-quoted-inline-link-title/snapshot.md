## tokenizes: tokens

```
enter:block-quote[0,29] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,17] enter:data[2,17] exit:data[2,17] exit:chunk-text[2,17] enter:block-quote-prefix[18,20] exit:block-quote-prefix[18,20] enter:chunk-text[20,28] enter:data[20,28] exit:data[20,28] exit:chunk-text[20,28] exit:block-quote[0,29] end=29
```

## parses: tree

```
Root[0,29]
  children: Blockquote[0,29]
    children: Paragraph[2,29]
      children: Link[2,28] url[6,10] title[12,26]
        children: Text[3,4] value="x"
```

## prints {"mode":"beautify"}: code

```
> [x](/url "first&#10;second")
```

## prints {"mode":"copy"}: code

```
> [x](/url "first
> second")

```
