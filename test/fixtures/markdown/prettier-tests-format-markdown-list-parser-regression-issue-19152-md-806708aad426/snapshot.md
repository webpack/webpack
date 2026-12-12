## tokenizes: tokens

```
enter:list-unordered[0,16] enter:list-item[0,9] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[5,8] enter:data[5,8] exit:data[5,8] exit:chunk-text[5,8] exit:list-item[0,9] enter:list-item[9,16] enter:list-item-prefix[9,10] enter:list-item-marker[9,10] exit:list-item-marker[9,10] exit:list-item-prefix[9,10] enter:chunk-text[11,15] enter:data[11,15] exit:data[11,15] exit:chunk-text[11,15] exit:list-item[9,16] exit:list-unordered[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children: List[0,16]
    children[0]: ListItem[0,9]
      children: Paragraph[5,9]
        children: Text[5,8] value="foo"
    children[1]: ListItem[9,16]
      children: Code[10,16] value="  foo\n" indented
```

## prints {"mode":"beautify"}: code

```
- foo
-       foo
```

## prints {"mode":"copy"}: code

```
-    foo
-		foo

```
