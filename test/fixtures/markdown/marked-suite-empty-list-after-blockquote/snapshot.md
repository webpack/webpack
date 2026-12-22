## tokenizes: tokens

```
enter:block-quote[0,6] enter:block-quote-prefix[0,2] exit:block-quote-prefix[0,2] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:block-quote[0,6] enter:list-unordered[6,8] enter:list-item[6,8] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] exit:list-item[6,8] exit:list-unordered[6,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:block-quote[9,21] enter:block-quote-prefix[9,11] exit:block-quote-prefix[9,11] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] enter:block-quote-prefix[15,17] exit:block-quote-prefix[15,17] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] exit:block-quote[9,21] enter:list-ordered[21,24] enter:list-item[21,24] enter:list-item-prefix[21,23] enter:list-item-value[21,22] exit:list-item-value[21,22] enter:list-item-marker[22,23] exit:list-item-marker[22,23] exit:list-item-prefix[21,23] exit:list-item[21,24] exit:list-ordered[21,24] end=24
```

## parses: tree

```
Root[0,24]
  children[0]: Blockquote[0,6]
    children: Paragraph[2,6]
      children: Text[2,5] value="foo"
  children[1]: List[6,8]
    children: ListItem[6,8]
  children[2]: Blockquote[9,21]
    children: Paragraph[11,21]
      children[0]: Text[11,14] value="foo"
      children[1]: Text[14,15] value="\n"
      children[2]: Text[17,20] value="bar"
  children[3]: List[21,24] value=1 ordered
    children: ListItem[21,24]
```

## prints {"mode":"beautify"}: code

```
> foo

- 

> foo
> bar

1. 
```

## prints {"mode":"copy"}: code

```
> foo
-

> foo
> bar
1.

```
