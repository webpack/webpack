## tokenizes: tokens

```
enter:list-unordered[0,22] enter:list-item[0,18] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:list-unordered[6,18] enter:list-item[6,11] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,10] enter:data[8,10] exit:data[8,10] exit:chunk-text[8,10] exit:list-item[6,11] enter:list-item[13,18] enter:list-item-prefix[13,14] enter:list-item-marker[13,14] exit:list-item-marker[13,14] exit:list-item-prefix[13,14] enter:chunk-text[15,17] enter:data[15,17] exit:data[15,17] exit:chunk-text[15,17] exit:list-item[13,18] exit:list-unordered[6,18] exit:list-item[0,18] enter:list-item[18,22] enter:list-item-prefix[18,19] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[18,19] enter:chunk-text[20,21] enter:data[20,21] exit:data[20,21] exit:chunk-text[20,21] exit:list-item[18,22] exit:list-unordered[0,22] end=22
```

## parses: tree

```
Root[0,22]
  children: List[0,22]
    children[0]: ListItem[0,18]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: List[6,18]
        children[0]: ListItem[6,11]
          children: Paragraph[8,11]
            children: Text[8,10] value="n1"
        children[1]: ListItem[13,18]
          children: Paragraph[15,18]
            children: Text[15,17] value="n2"
    children[1]: ListItem[18,22]
      children: Paragraph[20,22]
        children: Text[20,21] value="b"
```

## prints {"mode":"minify"}: code

```
* a
  * n1
  * n2
* b
```

## prints {"mode":"beautify"}: code

```
* a
  * n1
  * n2
* b
```
