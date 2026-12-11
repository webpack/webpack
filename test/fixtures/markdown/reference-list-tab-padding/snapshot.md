## tokenizes: tokens

```
enter:list-unordered[0,7] enter:list-item[0,7] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] exit:list-item[0,7] exit:list-unordered[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: List[0,7]
    children: ListItem[0,7]
      children: Code[1,7] value="  foo\n" indented
```

## prints {"mode":"beautify"}: code

```
-       foo
```

## prints {"mode":"copy"}: code

```
-		foo

```
