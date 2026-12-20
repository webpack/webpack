## tokenizes: tokens

```
enter:code-indented[0,9] exit:code-indented[0,9] enter:list-unordered[9,20] enter:list-item[9,20] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,19] enter:data[13,19] exit:data[13,19] exit:chunk-text[13,19] exit:list-item[9,20] exit:list-unordered[9,20] end=20
```

## parses: tree

```
Root[0,20]
  children[0]: Code[0,9] value="code\n" indented
  children[1]: List[9,20]
    children: ListItem[9,20]
      children: List[13,20] value=2 ordered
        children: ListItem[13,20]
          children: Paragraph[16,20]
            children: Text[16,19] value="foo"
```

## prints {"mode":"beautify"}: code

```
    code

- 2. foo
```

## prints {"mode":"copy"}: code

```
    code
  -	2. foo

```
