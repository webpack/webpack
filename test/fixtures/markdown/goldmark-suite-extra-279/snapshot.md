## tokenizes: tokens

```
enter:list-unordered[0,60] enter:list-item[0,60] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:list-unordered[8,60] enter:list-item[8,60] enter:list-item-prefix[8,9] enter:list-item-marker[8,9] exit:list-item-marker[8,9] exit:list-item-prefix[8,9] enter:chunk-text[11,14] enter:data[11,14] exit:data[11,14] exit:chunk-text[11,14] enter:chunk-text[20,31] enter:data[20,31] exit:data[20,31] exit:chunk-text[20,31] enter:chunk-text[37,40] enter:data[37,40] exit:data[37,40] exit:chunk-text[37,40] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:chunk-text[47,50] enter:data[47,50] exit:data[47,50] exit:chunk-text[47,50] enter:chunk-text[56,59] enter:data[56,59] exit:data[56,59] exit:chunk-text[56,59] exit:list-item[8,60] exit:list-unordered[8,60] exit:list-item[0,60] exit:list-unordered[0,60] end=60
```

## parses: tree

```
Root[0,60]
  children: List[0,60]
    children: ListItem[0,60]
      children[0]: Paragraph[2,6]
        children: Text[2,5] value="foo"
      children[1]: List[8,60]
        children: ListItem[8,60]
          children[0]: Paragraph[11,15]
            children: Text[11,14] value="bar"
          children[1]: Code[20,60] name="Makefile" value="foo\n\nfoo\n" lang[23,31]
```

## prints {"mode":"beautify"}: code

````
* foo
  - bar
    ```Makefile
    foo
    
    foo
    ```
````

## prints {"mode":"copy"}: code

````
* foo
  -  bar
     ```Makefile
     foo

     foo
     ```

````
