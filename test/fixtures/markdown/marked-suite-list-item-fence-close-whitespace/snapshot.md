## tokenizes: tokens

```
enter:list-unordered[0,27] enter:list-item[0,27] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[8,12] enter:data[8,12] exit:data[8,12] exit:chunk-text[8,12] enter:chunk-text[15,19] enter:data[15,19] exit:data[15,19] exit:chunk-text[15,19] enter:chunk-text[22,26] enter:data[22,26] exit:data[22,26] exit:chunk-text[22,26] exit:list-item[0,27] exit:list-unordered[0,27] enter:paragraph[27,37] enter:chunk-text[27,36] enter:data[27,36] exit:data[27,36] exit:chunk-text[27,36] exit:paragraph[27,37] end=37
```

## parses: tree

````
Root[0,37]
  children[0]: List[0,27]
    children: ListItem[0,27]
      children: Code[2,27] value="code\n``` \nmore\n"
  children[1]: Paragraph[27,37]
    children: Text[28,36] value="not code"
````

## prints {"mode":"beautify"}: code

````
- ```
  code
  ``` 
  more
  ```

not code
````

## prints {"mode":"copy"}: code

````
- ```
  code
  ``` 
  more
 not code

````
