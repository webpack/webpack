## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,11] enter:emphasis[2,11] enter:attention-sequence[2,3] exit:attention-sequence[2,3] enter:chunk-text[3,10] enter:data[3,10] exit:data[3,10] exit:chunk-text[3,10] enter:attention-sequence[10,11] exit:attention-sequence[10,11] exit:emphasis[2,11] exit:chunk-text[2,11] exit:list-item[0,12] exit:list-unordered[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: List[0,12]
    children: ListItem[0,12]
      children: Paragraph[2,12]
        children: Emphasis[2,11]
          children: Text[3,10] value="literal"
```

## prints {"mode":"beautify"}: code

```
- *literal*
```

## prints {"mode":"copy"}: code

```
- *literal*

```
