## tokenizes: tokens

```
enter:list-unordered[0,2] enter:list-item[0,2] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] exit:list-item[0,2] exit:list-unordered[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:paragraph[3,9] enter:chunk-text[3,8] enter:data[3,8] exit:data[3,8] exit:chunk-text[3,8] exit:paragraph[3,9] end=9
```

## parses: tree

```
Root[0,9]
  children[0]: List[0,2]
    children: ListItem[0,2]
  children[1]: Paragraph[3,9]
    children: Text[5,8] value="foo"
```

## prints {"mode":"beautify"}: code

```
- 

foo
```

## prints {"mode":"copy"}: code

```
-

  foo

```
