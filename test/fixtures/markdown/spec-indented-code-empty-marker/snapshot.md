## tokenizes: tokens

```
enter:code-indented[0,9] exit:code-indented[0,9] enter:list-unordered[9,13] enter:list-item[9,13] enter:list-item-prefix[9,10] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[9,10] enter:chunk-text[11,12] enter:data[11,12] exit:data[11,12] exit:chunk-text[11,12] exit:list-item[9,13] exit:list-unordered[9,13] end=13
```

## parses: tree

```
Root[0,13]
  children[0]: Code[0,9] value="code\n" indented
  children[1]: List[9,13]
    children: ListItem[9,13]
      children: List[11,13]
        children: ListItem[11,13]
```

## prints {"mode":"beautify"}: code

```
    code

- - 
```

## prints {"mode":"copy"}: code

```
    code
- -

```
