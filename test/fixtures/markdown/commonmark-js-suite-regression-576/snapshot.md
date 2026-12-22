## tokenizes: tokens

```
enter:list-unordered[0,17] enter:list-item[0,17] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:line-ending-blank[6,11] exit:line-ending-blank[6,11] enter:chunk-text[13,16] enter:data[13,16] exit:data[13,16] exit:chunk-text[13,16] exit:list-item[0,17] exit:list-unordered[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:code-fenced[18,29] enter:code-fenced-fence[18,22] enter:code-fenced-fence-sequence[18,21] exit:code-fenced-fence-sequence[18,21] exit:code-fenced-fence[18,22] enter:code-fenced-value[22,25] exit:code-fenced-value[22,25] enter:code-fenced-fence[25,29] enter:code-fenced-fence-sequence[25,28] exit:code-fenced-fence-sequence[25,28] exit:code-fenced-fence[25,29] exit:code-fenced[18,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: List[0,17]
    children: ListItem[0,17]
      children: Code[2,17] value="  \n"
  children[1]: Code[18,29] value="  \n"
```

## prints {"mode":"beautify"}: code

````
- ```
    
  ```

```
  
```
````

## prints {"mode":"copy"}: code

````
- ```
    
  ```

```
  
```

````
