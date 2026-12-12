## tokenizes: tokens

```
enter:list-unordered[0,24] enter:list-item[0,24] enter:list-item-prefix[1,2] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[1,2] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:list-unordered[10,16] enter:list-item[10,16] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] exit:list-item[10,16] exit:list-unordered[10,16] enter:list-unordered[17,24] enter:list-item[17,24] enter:list-item-prefix[18,19] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[18,19] enter:chunk-text[20,23] enter:data[20,23] exit:data[20,23] exit:chunk-text[20,23] exit:list-item[17,24] exit:list-unordered[17,24] exit:list-item[0,24] exit:list-unordered[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: List[0,24]
    children: ListItem[0,24]
      children[0]: Paragraph[3,7]
        children: Text[3,6] value="foo"
      children[1]: List[10,24]
        children: ListItem[10,24]
          children[0]: Paragraph[12,16]
            children: Text[12,15] value="bar"
          children[1]: List[18,24]
            children: ListItem[18,24]
              children: Paragraph[20,24]
                children: Text[20,23] value="baz"
```

## prints {"mode":"beautify"}: code

```
- foo
  - bar
    - baz
```

## prints {"mode":"copy"}: code

```
 - foo
   - bar
	 - baz

```
