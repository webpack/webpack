## tokenizes: tokens

```
enter:list-ordered[0,3] enter:list-item[0,3] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] exit:list-item[0,3] exit:list-ordered[0,3] enter:paragraph[3,64] enter:chunk-text[3,63] enter:data[3,63] exit:data[3,63] exit:chunk-text[3,63] exit:paragraph[3,64] end=64
```

## parses: tree

```
Root[0,64]
  children[0]: List[0,3] value=1 ordered
    children: ListItem[0,3]
  children[1]: Paragraph[3,64]
    children: Text[5,63] value="This is not in the list at all. It's a paragraph after it."
```

## prints {"mode":"beautify"}: code

```
1. 

This is not in the list at all. It's a paragraph after it.
```

## prints {"mode":"copy"}: code

```
1.
  This is not in the list at all. It's a paragraph after it.

```
