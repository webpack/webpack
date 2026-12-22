## tokenizes: tokens

```
enter:list-unordered[0,43] enter:list-item[0,43] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:chunk-text[10,15] enter:data[10,15] exit:data[10,15] exit:chunk-text[10,15] enter:chunk-text[18,21] enter:data[18,21] exit:data[18,21] exit:chunk-text[18,21] enter:chunk-text[24,28] enter:data[24,28] exit:data[24,28] exit:chunk-text[24,28] enter:chunk-text[31,34] enter:data[31,34] exit:data[31,34] exit:chunk-text[31,34] enter:chunk-text[37,42] enter:data[37,42] exit:data[37,42] exit:chunk-text[37,42] exit:list-item[0,43] exit:list-unordered[0,43] end=43
```

## parses: tree

```
Root[0,43]
  children: List[0,43]
    children: ListItem[0,43] spread
      children[0]: Paragraph[2,7]
        children: Text[2,6] value="List"
      children[1]: Code[10,43] value="A\n\tB\nC\n"
```

## prints {"mode":"beautify"}: code

````
- List
  
  ```
  A
  	B
  C
  ```
````

## prints {"mode":"copy"}: code

````
- List

    ```
    A
    	B
    C
    ```

````
