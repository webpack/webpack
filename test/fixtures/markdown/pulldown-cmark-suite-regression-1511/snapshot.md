## tokenizes: tokens

```
enter:list-unordered[0,2] enter:list-item[0,2] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] exit:list-item[0,2] exit:list-unordered[0,2] enter:line-ending-blank[2,3] exit:line-ending-blank[2,3] enter:code-indented[3,6] exit:code-indented[3,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:list-unordered[8,16] enter:list-item[8,16] enter:list-item-prefix[8,9] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[8,9] enter:chunk-text[10,11] enter:data[10,11] exit:data[10,11] exit:chunk-text[10,11] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:list-unordered[13,16] enter:list-item[13,16] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] exit:list-item[13,16] exit:list-unordered[13,16] exit:list-item[8,16] exit:list-unordered[8,16] end=16
```

## parses: tree

```
Root[0,16]
  children[0]: List[0,2]
    children: ListItem[0,2]
  children[1]: Code[3,6] value="-\n" indented
  children[2]: List[8,16]
    children: ListItem[8,16] spread
      children[0]: Paragraph[10,12]
        children: Text[10,11] value="x"
      children[1]: List[13,16]
        children: ListItem[13,16]
```

## prints {"mode":"beautify"}: code

````
- 

```
-
```

- x
  
  - 
````

## prints {"mode":"copy"}: code

```
-

	-


- x

	-

```
