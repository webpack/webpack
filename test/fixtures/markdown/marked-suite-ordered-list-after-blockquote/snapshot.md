## tokenizes: tokens

```
enter:list-ordered[0,8] enter:list-item[0,8] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,7] enter:data[3,7] exit:data[3,7] exit:chunk-text[3,7] exit:list-item[0,8] exit:list-ordered[0,8] enter:block-quote[8,21] enter:block-quote-prefix[8,10] exit:block-quote-prefix[8,10] enter:chunk-text[10,20] enter:data[10,20] exit:data[10,20] exit:chunk-text[10,20] exit:block-quote[8,21] enter:list-ordered[21,29] enter:list-item[21,29] enter:list-item-prefix[21,23] enter:list-item-value[21,22] exit:list-item-value[21,22] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[21,23] enter:chunk-text[24,28] enter:data[24,28] exit:data[24,28] exit:chunk-text[24,28] exit:list-item[21,29] exit:list-ordered[21,29] enter:block-quote[29,42] enter:block-quote-prefix[29,31] exit:block-quote-prefix[29,31] enter:chunk-text[31,41] enter:data[31,41] exit:data[31,41] exit:chunk-text[31,41] exit:block-quote[29,42] end=42
```

## parses: tree

```
Root[0,42]
  children[0]: List[0,8] value=1 ordered
    children: ListItem[0,8]
      children: Paragraph[3,8]
        children: Text[3,7] value="test"
  children[1]: Blockquote[8,21]
    children: Paragraph[10,21]
      children: Text[10,20] value="blockquote"
  children[2]: List[21,29] value=2 ordered
    children: ListItem[21,29]
      children: Paragraph[24,29]
        children: Text[24,28] value="test"
  children[3]: Blockquote[29,42]
    children: Paragraph[31,42]
      children: Text[31,41] value="blockquote"
```

## prints {"mode":"beautify"}: code

```
1. test

> blockquote

2. test

> blockquote
```

## prints {"mode":"copy"}: code

```
1. test
> blockquote
2. test
> blockquote

```
