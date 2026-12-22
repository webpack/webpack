## tokenizes: tokens

```
enter:block-quote[0,17] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:block-quote-prefix[10,12] exit:block-quote-prefix[10,12] enter:chunk-text[12,16] enter:data[12,16] exit:data[12,16] exit:chunk-text[12,16] exit:block-quote[0,17] enter:list-ordered[17,22] enter:list-item[17,22] enter:list-item-prefix[17,19] enter:list-item-value[17,18] exit:list-item-value[17,18] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[17,19] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] exit:list-item[17,22] exit:list-ordered[17,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Blockquote[0,17]
    children[0]: Definition[2,10] name="r" value="r" url[7,9]
    children[1]: Paragraph[12,17]
      children: Text[12,16] value="2. x"
  children[1]: List[17,22] value=2 ordered
    children: ListItem[17,22]
      children: Paragraph[20,22]
        children: Text[20,21] value="y"
```

## prints {"mode":"beautify"}: code

```
> [r]: /u
>
> 2\. x

2. y
```

## prints {"mode":"copy"}: code

```
> [r]: /u
> 2. x
2. y

```
