## tokenizes: tokens

```
enter:list-unordered[0,8] enter:list-item[0,8] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] exit:list-item[0,8] exit:list-unordered[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: List[0,8]
    children: ListItem[0,8]
      children: Code[2,8] value="  foo\n" indented
```

## prints {"mode":"beautify"}: code

```
-       foo
```

## prints {"mode":"copy"}: code

```
- 		foo

```
