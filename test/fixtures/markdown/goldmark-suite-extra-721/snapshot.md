## tokenizes: tokens

```
enter:list-ordered[0,3] enter:list-item[0,3] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] exit:list-item[0,3] exit:list-ordered[0,3] enter:block-quote[3,22] enter:block-quote-prefix[3,5] exit:block-quote-prefix[3,5] enter:chunk-text[5,21] enter:data[5,21] exit:data[5,21] exit:chunk-text[5,21] exit:block-quote[3,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: List[0,3] value=1 ordered
    children: ListItem[0,3]
  children[1]: Blockquote[3,22]
    children: Paragraph[5,22]
      children: Text[5,21] value="This is a quote."
```

## prints {"mode":"beautify"}: code

```
1. 

> This is a quote.
```

## prints {"mode":"copy"}: code

```
1.
> This is a quote.

```
