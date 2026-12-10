## tokenizes: tokens

```
enter:list-unordered[0,4] enter:list-item[0,4] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] exit:list-item[0,4] exit:list-unordered[0,4] enter:list-unordered[4,8] enter:list-item[4,8] enter:list-item-prefix[4,5] enter:list-item-marker[4,5] exit:list-item-marker[4,5] exit:list-item-prefix[4,5] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] exit:list-item[4,8] exit:list-unordered[4,8] enter:list-unordered[8,12] enter:list-item[8,12] enter:list-item-prefix[8,9] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[8,9] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] exit:list-item[8,12] exit:list-unordered[8,12] end=12
```

## parses: tree

```
Root[0,12]
  children[0]: List[0,4]
    children: ListItem[0,4]
      children: Paragraph[2,4]
        children: Text[2,3] value="a"
  children[1]: List[4,8]
    children: ListItem[4,8]
      children: Paragraph[6,8]
        children: Text[6,7] value="b"
  children[2]: List[8,12]
    children: ListItem[8,12]
      children: Paragraph[10,12]
        children: Text[10,11] value="c"
```

## prints {"mode":"minify"}: code

```
- a

+ b

* c
```

## prints {"mode":"beautify"}: code

```
- a

+ b

* c
```
