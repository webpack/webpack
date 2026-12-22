## tokenizes: tokens

```
enter:list-ordered[0,33] enter:list-item[0,33] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,4] enter:data[3,4] exit:data[3,4] exit:chunk-text[3,4] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] enter:chunk-text[15,17] enter:data[15,17] exit:data[15,17] exit:chunk-text[15,17] enter:chunk-text[21,24] enter:data[21,24] exit:data[21,24] exit:chunk-text[21,24] enter:chunk-text[28,32] enter:data[28,32] exit:data[28,32] exit:chunk-text[28,32] exit:list-item[0,33] exit:list-ordered[0,33] end=33
```

## parses: tree

```
Root[0,33]
  children: List[0,33] value=1 ordered
    children: ListItem[0,33]
      children[0]: Paragraph[3,5]
        children: Text[3,4] value="a"
      children[1]: Code[8,25] value="\tx\n"
      children[2]: Paragraph[28,33]
        children: Text[28,32] value="para"
```

## prints {"mode":"beautify"}: code

````
1. a
   ```
   	x
   ```
   para
````

## prints {"mode":"copy"}: code

````
1. a
   ```
   	x
   ```
   para

````
