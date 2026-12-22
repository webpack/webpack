## tokenizes: tokens

```
enter:list-unordered[0,21] enter:list-item[0,21] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,6] enter:data[2,3] exit:data[2,3] enter:data[3,6] exit:data[3,6] exit:chunk-text[2,6] enter:list-unordered[9,14] enter:list-item[9,14] enter:list-item-prefix[9,10] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[9,10] enter:chunk-text[11,13] enter:data[11,13] exit:data[11,13] exit:chunk-text[11,13] exit:list-item[9,14] exit:list-unordered[9,14] enter:chunk-text[16,20] enter:data[16,19] exit:data[16,19] enter:data[19,20] exit:data[19,20] exit:chunk-text[16,20] exit:list-item[0,21] exit:list-unordered[0,21] end=21
```

## parses: tree

```
Root[0,21]
  children: List[0,21]
    children: ListItem[0,21]
      children[0]: Paragraph[2,7]
        children[0]: Text[2,3] value="`"
        children[1]: Text[3,6] value="foo"
      children[1]: List[9,14]
        children: ListItem[9,14]
          children: List[11,14]
            children: ListItem[11,14]
      children[2]: Paragraph[16,21]
        children[0]: Text[16,19] value="baz"
        children[1]: Text[19,20] value="`"
```

## prints {"mode":"beautify"}: code

```
- `foo
  - - 
  baz`
```

## prints {"mode":"copy"}: code

```
- `foo
  - - 
  baz`

```
