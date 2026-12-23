## tokenizes: tokens

```
enter:list-ordered[0,23] enter:list-item[0,23] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,8] enter:data[3,5] exit:data[3,5] enter:data[5,8] exit:data[5,8] exit:chunk-text[3,8] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:chunk-text[20,22] enter:data[20,22] exit:data[20,22] exit:chunk-text[20,22] exit:list-item[0,23] exit:list-ordered[0,23] end=23
```

## parses: tree

```
Root[0,23]
  children: List[0,23] value=1 ordered
    children: ListItem[0,23] spread
      children[0]: Blockquote[3,16]
        children: Code[5,16] value="x\n"
      children[1]: Paragraph[20,23]
        children: Text[21,22] value="y"
```

## prints {"mode":"beautify"}: code

````
1. > ```
   > x
   > ```
   
   y
````

## prints {"mode":"copy"}: code

````
1. > ```
   > x

   	y

````
