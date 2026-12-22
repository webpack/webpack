## tokenizes: tokens

```
enter:list-unordered[0,15] enter:list-item[0,11] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] exit:list-item[0,11] enter:list-item[11,15] enter:list-item-prefix[11,12] enter:list-item-marker[11,12] exit:list-item-marker[11,12] exit:list-item-prefix[11,12] enter:chunk-text[13,14] enter:data[13,14] exit:data[13,14] exit:chunk-text[13,14] exit:list-item[11,15] exit:list-unordered[0,15] end=15
```

## parses: tree

```
Root[0,15]
  children: List[0,15]
    children[0]: ListItem[0,11]
      children: Code[2,11] value="#\n\n"
    children[1]: ListItem[11,15]
      children: Paragraph[13,15]
        children: Text[13,14] value="b"
```

## prints {"mode":"beautify"}: code

````
- ```
  #
  
  ```
- b
````

## prints {"mode":"copy"}: code

```
- ~~~
  #

- b

```
