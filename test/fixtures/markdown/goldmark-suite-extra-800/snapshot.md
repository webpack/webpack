## tokenizes: tokens

```
enter:list-unordered[0,11] enter:list-item[0,11] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:list-unordered[5,11] enter:list-item[5,11] enter:list-item-prefix[5,6] enter:list-item-marker[5,6] exit:list-item-marker[5,6] exit:list-item-prefix[5,6] enter:chunk-text[7,10] enter:data[7,10] exit:data[7,10] exit:chunk-text[7,10] exit:list-item[5,11] exit:list-unordered[5,11] exit:list-item[0,11] exit:list-unordered[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: List[0,11]
    children: ListItem[0,11]
      children: List[5,11]
        children: ListItem[5,11]
          children: Paragraph[7,11]
            children: Text[7,10] value="foo"
```

## prints {"mode":"beautify"}: code

```
- - foo
```

## prints {"mode":"copy"}: code

```
- 
  - foo

```
