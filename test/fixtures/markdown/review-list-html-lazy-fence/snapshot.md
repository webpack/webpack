## tokenizes: tokens

```
enter:list-unordered[0,11] enter:list-item[0,11] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[4,10] enter:data[4,10] exit:data[4,10] exit:chunk-text[4,10] exit:list-item[0,11] exit:list-unordered[0,11] enter:html-flow[11,75] exit:html-flow[11,75] end=75
```

## parses: tree

````
Root[0,75]
  children[0]: List[0,11]
    children: ListItem[0,11]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: Html[4,11] value="<span>\n"
  children[1]: Html[11,75] value="</span>\n  ```\n  code\n     ```\n*after* [link](/url) <b>after</b>\n"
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
