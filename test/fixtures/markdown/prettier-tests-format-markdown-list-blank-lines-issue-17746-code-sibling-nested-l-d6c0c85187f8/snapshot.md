## tokenizes: tokens

```
enter:list-unordered[0,31] enter:list-item[0,20] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:chunk-text[6,9] enter:data[6,9] exit:data[6,9] exit:chunk-text[6,9] enter:chunk-text[12,13] enter:data[12,13] exit:data[12,13] exit:chunk-text[12,13] enter:chunk-text[16,19] enter:data[16,19] exit:data[16,19] exit:chunk-text[16,19] exit:list-item[0,20] enter:list-item[20,31] enter:list-item-prefix[20,21] enter:list-item-marker[20,21] exit:list-item-marker[20,21] exit:list-item-prefix[20,21] enter:chunk-text[22,23] enter:data[22,23] exit:data[22,23] exit:chunk-text[22,23] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:list-unordered[27,31] enter:list-item[27,31] enter:list-item-prefix[27,28] enter:list-item-marker[27,28] exit:list-item-marker[27,28] exit:list-item-prefix[27,28] enter:chunk-text[29,30] enter:data[29,30] exit:data[29,30] exit:chunk-text[29,30] exit:list-item[27,31] exit:list-unordered[27,31] exit:list-item[20,31] exit:list-unordered[0,31] end=31
```

## parses: tree

```
Root[0,31]
  children: List[0,31]
    children[0]: ListItem[0,20]
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: Code[6,20] value="b\n"
    children[1]: ListItem[20,31] spread
      children[0]: Paragraph[22,24]
        children: Text[22,23] value="c"
      children[1]: List[27,31]
        children: ListItem[27,31]
          children: Paragraph[29,31]
            children: Text[29,30] value="d"
```

## prints {"mode":"beautify"}: code

````
- a
  ```
  b
  ```
- c
  
  - d
````

## prints {"mode":"copy"}: code

````
- a
  ```
  b
  ```
- c

  - d

````
