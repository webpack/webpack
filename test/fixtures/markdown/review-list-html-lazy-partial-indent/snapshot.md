## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[5,11] enter:data[5,11] exit:data[5,11] exit:chunk-text[5,11] exit:list-item[0,12] exit:list-unordered[0,12] enter:html-flow[12,77] exit:html-flow[12,77] end=77
```

## parses: tree

````
Root[0,77]
  children[0]: List[0,12]
    children: ListItem[0,12]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: Html[4,12] value=" <span>\n"
  children[1]: Html[12,77] value=" </span>\n  ```\n  code\n     ```\n*after* [link](/url) <b>after</b>\n"
````

## prints {"mode":"beautify"}: code

````
- a
 <span>

 </span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````

## prints {"mode":"copy"}: code

````
- a
 <span>
 </span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````
