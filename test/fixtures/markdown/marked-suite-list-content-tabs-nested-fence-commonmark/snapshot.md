## tokenizes: tokens

```
enter:list-unordered[0,36] enter:list-item[0,36] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:list-unordered[10,36] enter:list-item[10,36] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] enter:chunk-text[20,27] enter:data[20,27] exit:data[20,27] exit:chunk-text[20,27] enter:chunk-text[32,35] enter:data[32,35] exit:data[32,35] exit:chunk-text[32,35] exit:list-item[10,36] exit:list-unordered[10,36] exit:list-item[0,36] exit:list-unordered[0,36] end=36
```

## parses: tree

```
Root[0,36]
  children: List[0,36]
    children: ListItem[0,36]
      children[0]: Paragraph[2,8]
        children: Text[2,7] value="outer"
      children[1]: List[10,36]
        children: ListItem[10,36]
          children: Code[12,36] value="foo\tbar\n"
```

## prints {"mode":"beautify"}: code

````
- outer
  - ```
    foo	bar
    ```
````

## prints {"mode":"copy"}: code

````
- outer
  - ```
    foo	bar
    ```

````
