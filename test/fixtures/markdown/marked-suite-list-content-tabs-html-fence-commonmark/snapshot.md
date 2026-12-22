## tokenizes: tokens

```
enter:list-ordered[0,38] enter:list-item[0,38] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:chunk-text[8,13] enter:data[8,13] exit:data[8,13] exit:chunk-text[8,13] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] enter:chunk-text[24,30] enter:data[24,30] exit:data[24,30] exit:chunk-text[24,30] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] enter:chunk-text[35,37] enter:data[35,37] exit:data[35,37] exit:chunk-text[35,37] exit:list-item[0,38] exit:list-ordered[0,38] end=38
```

## parses: tree

````
Root[0,38]
  children: List[0,38] value=1 ordered
    children: ListItem[0,38] spread
      children[0]: Paragraph[3,5]
        children: Text[3,4] value="a"
      children[1]: Html[8,31] value="<div>\n```\n</div>\n"
      children[2]: Paragraph[35,38]
        children: Text[36,37] value="x"
````

## prints {"mode":"beautify"}: code

````
1. a
   
   <div>
   ```
   </div>
   
   x

````

## prints {"mode":"copy"}: code

````
1. a
   <div>
   ```
   </div>

   	x

````
