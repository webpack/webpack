## tokenizes: tokens

```
enter:list-unordered[0,19] enter:list-item[0,15] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:list-unordered[6,15] enter:list-item[6,15] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,14] enter:data[8,14] exit:data[8,14] exit:chunk-text[8,14] exit:list-item[6,15] exit:list-unordered[6,15] exit:list-item[0,15] enter:list-item[15,19] enter:list-item-prefix[15,16] enter:list-item-marker[15,16] exit:list-item-marker[15,16] exit:list-item-prefix[15,16] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] exit:list-item[15,19] exit:list-unordered[0,19] end=19
```

## parses: tree

```
Root[0,19]
  children: List[0,19]
    children[0]: ListItem[0,15]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: List[6,15]
        children: ListItem[6,15]
          children: Paragraph[8,15]
            children: Text[8,14] value="nested"
    children[1]: ListItem[15,19]
      children: Paragraph[17,19]
        children: Text[17,18] value="b"
```

## prints {"mode":"minify"}: code

```
* a
  * nested
* b
```

## prints {"mode":"beautify"}: code

```
* a
  * nested
* b
```
