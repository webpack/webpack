## tokenizes: tokens

```
enter:list-unordered[0,17] enter:list-item[0,17] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:chunk-text[10,16] enter:data[10,16] exit:data[10,16] exit:chunk-text[10,16] exit:list-item[0,17] exit:list-unordered[0,17] enter:html-flow[17,81] exit:html-flow[17,81] end=81
```

## parses: tree

````
Root[0,81]
  children[0]: List[0,17]
    children: ListItem[0,17]
      children[0]: Paragraph[2,10]
        children: Text[2,9] value="changed"
      children[1]: Html[10,17] value="<span>\n"
  children[1]: Html[17,81] value="</span>\n  ```\n  code\n     ```\n*after* [link](/url) <b>after</b>\n"
````

## prints {"mode":"beautify"}: code

````
- changed
<span>

</span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````

## prints {"mode":"copy"}: code

````
- changed
<span>
</span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````
