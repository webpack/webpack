## tokenizes: tokens

```
enter:list-unordered[0,14] enter:list-item[0,14] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[1,13] enter:data[1,13] exit:data[1,13] exit:chunk-text[1,13] exit:list-item[0,14] exit:list-unordered[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: List[0,14]
    children: ListItem[0,14]
      children: Code[1,14] value="*literal*\n" indented
```

## prints {"mode":"beautify"}: code

```
-     *literal*
```

## prints {"mode":"copy"}: code

```
-	  *literal*

```
