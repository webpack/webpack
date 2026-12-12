## tokenizes: tokens

```
enter:list-unordered[0,9] enter:list-item[0,9] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:list-unordered[5,9] enter:list-item[5,9] enter:list-item-prefix[5,6] enter:list-item-marker[5,6] exit:list-item-marker[5,6] exit:list-item-prefix[5,6] enter:chunk-text[7,8] enter:data[7,8] exit:data[7,8] exit:chunk-text[7,8] exit:list-item[5,9] exit:list-unordered[5,9] exit:list-item[0,9] exit:list-unordered[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children: List[0,9]
    children: ListItem[0,9]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: List[4,9]
        children: ListItem[4,9]
          children: Paragraph[7,9]
            children: Text[7,8] value="b"
```

## prints {"mode":"beautify"}: code

```
- a
  - b
```

## prints {"mode":"copy"}: code

```
- a
	- b

```
