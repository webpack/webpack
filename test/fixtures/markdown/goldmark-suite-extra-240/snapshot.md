## tokenizes: tokens

```
enter:list-unordered[0,41] enter:list-item[0,41] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:chunk-text[8,19] enter:data[8,19] exit:data[8,19] exit:chunk-text[8,19] enter:chunk-text[22,25] enter:data[22,25] exit:data[22,25] exit:chunk-text[22,25] enter:line-ending-blank[26,29] exit:line-ending-blank[26,29] enter:chunk-text[31,34] enter:data[31,34] exit:data[31,34] exit:chunk-text[31,34] enter:chunk-text[37,40] enter:data[37,40] exit:data[37,40] exit:chunk-text[37,40] exit:list-item[0,41] exit:list-unordered[0,41] end=41
```

## parses: tree

```
Root[0,41]
  children: List[0,41]
    children: ListItem[0,41]
      children[0]: Paragraph[2,6]
        children: Text[2,5] value="foo"
      children[1]: Code[8,41] name="Makefile" value="foo\n\nfoo\n" lang[11,19]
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
