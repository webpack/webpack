## tokenizes: tokens

```
enter:list-ordered[0,13] enter:list-item[0,13] enter:list-item-prefix[0,3] enter:list-item-value[0,2] exit:list-item-value[0,2] enter:list-item-marker[2,3] exit:list-item-marker[2,3] exit:list-item-prefix[0,3] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:chunk-text[6,12] enter:data[6,12] exit:data[6,12] exit:chunk-text[6,12] exit:list-item[0,13] exit:list-ordered[0,13] enter:html-flow[13,77] exit:html-flow[13,77] end=77
```

## parses: tree

````
Root[0,77]
  children[0]: List[0,13] value=17 ordered
    children: ListItem[0,13]
      children[0]: Paragraph[4,6]
        children: Text[4,5] value="a"
      children[1]: Html[6,13] value="<span>\n"
  children[1]: Html[13,77] value="</span>\n  ```\n  code\n     ```\n*after* [link](/url) <b>after</b>\n"
````

## prints {"mode":"beautify"}: code

````
17. a
<span>

</span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````

## prints {"mode":"copy"}: code

````
17. a
<span>
</span>
  ```
  code
     ```
*after* [link](/url) <b>after</b>

````
