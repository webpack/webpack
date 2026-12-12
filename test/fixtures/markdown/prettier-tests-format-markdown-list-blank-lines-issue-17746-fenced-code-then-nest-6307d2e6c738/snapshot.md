## tokenizes: tokens

```
enter:list-unordered[0,27] enter:list-item[0,23] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:list-unordered[19,23] enter:list-item[19,23] enter:list-item-prefix[19,20] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[19,20] enter:chunk-text[21,22] enter:data[21,22] exit:data[21,22] exit:chunk-text[21,22] exit:list-item[19,23] exit:list-unordered[19,23] exit:list-item[0,23] enter:list-item[23,27] enter:list-item-prefix[23,24] enter:list-item-marker[23,24] exit:list-item-marker[23,24] exit:list-item-prefix[23,24] enter:chunk-text[25,26] enter:data[25,26] exit:data[25,26] exit:chunk-text[25,26] exit:list-item[23,27] exit:list-unordered[0,27] end=27
```

## parses: tree

```
Root[0,27]
  children: List[0,27]
    children[0]: ListItem[0,23] spread
      children[0]: Code[2,16] value="a\n"
      children[1]: List[19,23]
        children: ListItem[19,23]
          children: Paragraph[21,23]
            children: Text[21,22] value="b"
    children[1]: ListItem[23,27]
      children: Paragraph[25,27]
        children: Text[25,26] value="c"
```

## prints {"mode":"beautify"}: code

````
- ```
  a
  ```
  
  - b
- c
````

## prints {"mode":"copy"}: code

````
- ```
  a
  ```

  - b
- c

````
