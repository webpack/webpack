## tokenizes: tokens

```
enter:code-indented[0,9] exit:code-indented[0,9] enter:list-unordered[9,18] enter:list-item[9,18] enter:list-item-prefix[9,10] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[9,10] enter:chunk-text[11,17] enter:data[11,17] exit:data[11,17] exit:chunk-text[11,17] exit:list-item[9,18] exit:list-unordered[9,18] end=18
```

## parses: tree

```
Root[0,18]
  children[0]: Code[0,9] value="code\n" indented
  children[1]: List[9,18]
    children: ListItem[9,18]
      children: List[11,18] value=1 ordered
        children: ListItem[11,18]
          children: Paragraph[14,18]
            children: Text[14,17] value="foo"
```

## prints {"mode":"beautify"}: code

```
    code

- 1. foo
```

## prints {"mode":"copy"}: code

```
    code
- 1. foo

```
