## tokenizes: tokens

```
enter:list-ordered[0,65] enter:list-item[0,65] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:chunk-text[8,13] enter:data[8,13] exit:data[8,13] exit:chunk-text[8,13] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] enter:chunk-text[24,26] enter:data[24,26] exit:data[24,26] exit:chunk-text[24,26] enter:chunk-text[30,33] enter:data[30,33] exit:data[30,33] exit:chunk-text[30,33] enter:chunk-text[37,43] enter:data[37,43] exit:data[37,43] exit:chunk-text[37,43] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:chunk-text[48,51] enter:data[48,51] exit:data[48,51] exit:chunk-text[48,51] enter:chunk-text[55,57] enter:data[55,57] exit:data[55,57] exit:chunk-text[55,57] enter:chunk-text[61,64] enter:data[61,64] exit:data[61,64] exit:chunk-text[61,64] exit:list-item[0,65] exit:list-ordered[0,65] end=65
```

## parses: tree

````
Root[0,65]
  children: List[0,65] value=1 ordered
    children: ListItem[0,65] spread
      children[0]: Paragraph[3,5]
        children: Text[3,4] value="a"
      children[1]: Html[8,44] value="<div>\n```\n\tx\n```\n</div>\n"
      children[2]: Code[48,65] value=" x\n"
````

## prints {"mode":"beautify"}: code

````
1. a
   
   <div>
   ```
   	x
   ```
   </div>
   
   ```
    x
   ```

````

## prints {"mode":"copy"}: code

````
1. a
   <div>
   ```
   	x
   ```
   </div>

   ```
    x
   ```

````
