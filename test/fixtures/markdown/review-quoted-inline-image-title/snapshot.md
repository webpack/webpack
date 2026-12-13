## tokenizes: tokens

```
enter:block-quote[0,30] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,18] enter:data[2,3] exit:data[2,3] enter:data[3,18] exit:data[3,18] exit:chunk-text[2,18] enter:block-quote-prefix[19,21] exit:block-quote-prefix[19,21] enter:chunk-text[21,29] enter:data[21,29] exit:data[21,29] exit:chunk-text[21,29] exit:block-quote[0,30] end=30
```

## parses: tree

```
Root[0,30]
  children: Blockquote[0,30]
    children: Paragraph[2,30]
      children: Image[2,29] url[7,11] title[13,27]
        children: Text[4,5] value="x"
```

## prints {"mode":"beautify"}: code

```
> ![x](/url "first&#10;second")
```

## prints {"mode":"copy"}: code

```
> ![x](/url "first
> second")

```
