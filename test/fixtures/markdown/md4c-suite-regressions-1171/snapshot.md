## tokenizes: tokens

```
enter:list-unordered[0,18] enter:list-item[0,18] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] enter:chunk-text[12,17] enter:data[12,13] exit:data[12,13] enter:data[13,17] exit:data[13,17] exit:chunk-text[12,17] exit:list-item[0,18] exit:list-unordered[0,18] end=18
```

## parses: tree

```
Root[0,18]
  children: List[0,18]
    children: ListItem[0,18]
      children: Paragraph[2,18]
        children[0]: InlineCode[2,13] value="foo"
        children[1]: Text[13,17] value=" bar"
```

## prints {"mode":"beautify"}: code

```
* `foo` bar
```

## prints {"mode":"copy"}: code

```
* `
  foo
  ` bar

```
