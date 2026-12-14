## tokenizes: tokens

```
enter:list-unordered[0,15] enter:list-item[0,15] enter:list-item-prefix[2,3] enter:list-item-marker[2,3] exit:list-item-marker[2,3] exit:list-item-prefix[2,3] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:chunk-text[8,14] enter:data[8,14] exit:data[8,14] exit:chunk-text[8,14] exit:list-item[0,15] exit:list-unordered[0,15] enter:html-flow[15,89] exit:html-flow[15,89] end=89
```

## parses: tree

````
Root[0,89]
  children[0]: List[0,15]
    children: ListItem[0,15]
      children[0]: Paragraph[4,6]
        children: Text[4,5] value="a"
      children[1]: Html[6,15] value="  <span>\n"
  children[1]: Html[15,89] value="  </span>\n    ```\n    code\n       ```\n  *after* [link](/url) <b>after</b>\n"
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
