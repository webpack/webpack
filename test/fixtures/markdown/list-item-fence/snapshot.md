## tokenizes: tokens

```
enter:list-unordered[0,21] enter:list-item[0,21] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,5] exit:data[2,5] enter:data[5,7] exit:data[5,7] exit:chunk-text[2,7] enter:chunk-text[10,14] enter:data[10,14] exit:data[10,14] exit:chunk-text[10,14] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] exit:list-item[0,21] exit:list-unordered[0,21] enter:paragraph[21,27] enter:chunk-text[21,26] enter:data[21,26] exit:data[21,26] exit:chunk-text[21,26] exit:paragraph[21,27] end=27
```

## parses: tree

```
Root[0,27]
  children[0]: List[0,21]
    children: ListItem[0,21]
      children: Code[2,21] name="js" value="code\n" lang[5,7]
  children[1]: Paragraph[21,27]
    children: Text[21,26] value="after"
```

## prints {"mode":"minify"}: code

````
- ```js
  code
  ```

after
````

## prints {"mode":"beautify"}: code

````
- ```js
  code
  ```

after
````
