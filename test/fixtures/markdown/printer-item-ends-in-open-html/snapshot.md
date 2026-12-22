## tokenizes: tokens

```
enter:block-quote[0,16] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:block-quote-prefix[10,11] exit:block-quote-prefix[10,11] enter:block-quote-prefix[12,14] exit:block-quote-prefix[12,14] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] exit:block-quote[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:list-unordered[17,25] enter:list-item[17,25] enter:list-item-prefix[17,18] enter:list-item-marker[17,18] exit:list-item-marker[17,18] exit:list-item-prefix[17,18] enter:chunk-text[19,23] enter:data[19,23] exit:data[19,23] exit:chunk-text[19,23] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] exit:list-item[17,25] exit:list-unordered[17,25] end=25
```

## parses: tree

```
Root[0,25]
  children[0]: Blockquote[0,16]
    children[0]: List[2,12] value=0 ordered
      children: ListItem[2,12]
        children: Html[5,12] value="<!--\n\n"
    children[1]: Paragraph[14,16]
      children: Text[14,15] value="b"
  children[1]: List[17,25]
    children: ListItem[17,25]
      children: Html[19,25] value="<!--\n\n"
```

## prints {"mode":"beautify"}: code

```
> 0) <!--
>
> b

- <!--
  

```

## prints {"mode":"copy"}: code

```
> 0) <!--
>
> b

- <!--


```
