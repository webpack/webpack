## tokenizes: tokens

```
enter:list-unordered[0,39] enter:list-item[0,39] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[8,19] enter:data[8,19] exit:data[8,19] exit:chunk-text[8,19] enter:chunk-text[22,25] enter:data[22,25] exit:data[22,25] exit:chunk-text[22,25] enter:chunk-text[28,32] enter:data[28,32] exit:data[28,32] exit:chunk-text[28,32] enter:chunk-text[35,38] enter:data[35,38] exit:data[35,38] exit:chunk-text[35,38] exit:list-item[0,39] exit:list-unordered[0,39] end=39
```

## parses: tree

```
Root[0,39]
  children: List[0,39]
    children: ListItem[0,39]
      children[0]: Paragraph[2,6]
        children: Text[2,5] value="foo"
      children[1]: Code[8,39] name="Makefile" value="foo\n\tfoo\n" lang[11,19]
```

## prints {"mode":"beautify"}: code

````
* foo
  ```Makefile
  foo
  	foo
  ```
````

## prints {"mode":"copy"}: code

````
* foo
  ```Makefile
  foo
  	foo
  ```

````
