## tokenizes: tokens

```
enter:list-unordered[0,122] enter:list-item[0,122] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,21] enter:data[2,21] exit:data[2,21] exit:chunk-text[2,21] enter:chunk-text[24,29] enter:data[24,29] exit:data[24,29] exit:chunk-text[24,29] enter:chunk-text[32,48] enter:data[32,48] exit:data[32,48] exit:chunk-text[32,48] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:chunk-text[52,80] enter:data[52,80] exit:data[52,80] exit:chunk-text[52,80] enter:chunk-text[83,113] enter:data[83,113] exit:data[83,113] exit:chunk-text[83,113] enter:chunk-text[116,121] enter:data[116,121] exit:data[116,121] exit:chunk-text[116,121] exit:list-item[0,122] exit:list-unordered[0,122] end=122
```

## parses: tree

```
Root[0,122]
  children: List[0,122]
    children: ListItem[0,122]
      children[0]: Paragraph[2,22]
        children: Text[2,21] value="This is a list item"
      children[1]: Code[24,122] value="This is a test\n\nThis line will be dropped.\nThis line will be displayed.\n"
```

## prints {"mode":"beautify"}: code

````
* This is a list item
  ```
  This is a test
  
  This line will be dropped.
  This line will be displayed.
  ```
````

## prints {"mode":"copy"}: code

````
* This is a list item
    ```
    This is a test

    This line will be dropped.
    This line will be displayed.
    ```

````
