## tokenizes: tokens

```
enter:list-unordered[0,97] enter:list-item[0,97] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:list-unordered[10,23] enter:list-item[10,23] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:chunk-text[16,22] enter:data[16,22] exit:data[16,22] exit:chunk-text[16,22] exit:list-item[10,23] exit:list-unordered[10,23] enter:chunk-text[25,32] enter:data[25,32] exit:data[25,32] exit:chunk-text[25,32] enter:chunk-text[35,40] enter:data[35,40] exit:data[35,40] exit:chunk-text[35,40] enter:chunk-text[43,49] enter:data[43,49] exit:data[43,49] exit:chunk-text[43,49] enter:chunk-text[52,60] enter:data[52,60] exit:data[52,60] exit:chunk-text[52,60] enter:chunk-text[63,96] enter:data[63,96] exit:data[63,96] exit:chunk-text[63,96] exit:list-item[0,97] exit:list-unordered[0,97] end=97
```

## parses: tree

````
Root[0,97]
  children: List[0,97]
    children: ListItem[0,97]
      children[0]: Paragraph[2,8]
        children: Text[2,7] value="outer"
      children[1]: List[10,23]
        children: ListItem[10,23]
          children[0]: Paragraph[12,14]
            children: Text[12,13] value="a"
          children[1]: Html[16,23] value="<span>\n"
      children[2]: Html[25,97] value="</span>\n  ```\n  code\n     ```\n*after* [link](/url) <b>after</b>\n"
````

## prints {"mode":"beautify"}: code

````
- outer
  - a
  <span>
  </span>
    ```
    code
       ```
  *after* [link](/url) <b>after</b>

````
