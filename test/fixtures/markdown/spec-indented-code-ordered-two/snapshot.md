## tokenizes: tokens

```
enter:code-indented[0,9] exit:code-indented[0,9] enter:list-ordered[9,16] enter:list-item[9,16] enter:list-item-prefix[9,11] enter:list-item-value[9,10] exit:list-item-value[9,10] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[9,11] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] exit:list-item[9,16] exit:list-ordered[9,16] end=16
```

## parses: tree

```
Root[0,16]
  children[0]: Code[0,9] value="code\n" indented
  children[1]: List[9,16] value=2 ordered
    children: ListItem[9,16]
      children: Paragraph[12,16]
        children: Text[12,15] value="foo"
```

## prints {"mode":"beautify"}: code

```
    code

2. foo
```

## prints {"mode":"copy"}: code

```
    code
2. foo

```
