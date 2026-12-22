## tokenizes: tokens

```
enter:list-ordered[0,41] enter:list-item[0,41] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] enter:chunk-text[15,20] enter:data[15,20] exit:data[15,20] exit:chunk-text[15,20] enter:chunk-text[24,26] enter:data[24,26] exit:data[24,26] exit:chunk-text[24,26] enter:chunk-text[30,33] enter:data[30,33] exit:data[30,33] exit:chunk-text[30,33] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:chunk-text[38,40] enter:data[38,40] exit:data[38,40] exit:chunk-text[38,40] exit:list-item[0,41] exit:list-ordered[0,41] end=41
```

## parses: tree

````
Root[0,41]
  children: List[0,41] value=1 ordered
    children: ListItem[0,41] spread
      children[0]: Paragraph[3,5]
        children: Text[3,4] value="a"
      children[1]: Code[8,34] value="- ```\n\tx\n"
      children[2]: Paragraph[38,41]
        children: Text[39,40] value="y"
````

## prints {"mode":"beautify"}: code

````
1. a
   
   ```
   - ```
   	x
   ```
   
   y
````

## prints {"mode":"copy"}: code

````
1. a
   ```
   - ```
   	x
   ```

   	y

````
