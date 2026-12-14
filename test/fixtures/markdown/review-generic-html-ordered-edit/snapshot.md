## tokenizes: tokens

```
enter:list-ordered[0,14] enter:list-item[0,14] enter:list-item-prefix[0,4] enter:list-item-value[0,3] exit:list-item-value[0,3] enter:list-item-marker[3,4] exit:list-item-marker[3,4] exit:list-item-prefix[0,4] enter:chunk-text[5,6] enter:data[5,6] exit:data[5,6] exit:chunk-text[5,6] enter:chunk-text[7,13] enter:data[7,13] exit:data[7,13] exit:chunk-text[7,13] exit:list-item[0,14] exit:list-ordered[0,14] enter:html-flow[14,78] exit:html-flow[14,78] end=78
```

## parses: tree

````
Root[0,78]
  children[0]: List[0,14] value=123 ordered
    children: ListItem[0,14]
      children[0]: Paragraph[5,7]
        children: Text[5,6] value="a"
      children[1]: Html[7,14] value="<span>\n"
  children[1]: Html[14,78] value="</span>\n  ```\n  code\n     ```\n*after* [link](/url) <b>after</b>\n"
````

## prints {"mode":"beautify"}: code

````
123. a
<span>

</span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````

## prints {"mode":"copy"}: code

````
123. a
<span>
</span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````
