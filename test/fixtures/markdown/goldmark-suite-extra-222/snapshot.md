## tokenizes: tokens

```
enter:list-unordered[0,31] enter:list-item[0,31] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] enter:line-ending-blank[6,10] exit:line-ending-blank[6,10] enter:chunk-text[12,19] enter:data[12,19] exit:data[12,19] exit:chunk-text[12,19] enter:chunk-text[22,30] enter:data[22,30] exit:data[22,30] exit:chunk-text[22,30] exit:list-item[0,31] exit:list-unordered[0,31] enter:line-ending-blank[31,32] exit:line-ending-blank[31,32] end=32
```

## parses: tree

```
Root[0,32]
  children: List[0,31]
    children: ListItem[0,31] spread
      children[0]: Paragraph[2,6]
        children: Text[2,5] value="foo"
      children[1]: Code[12,31] value="foo\n\tfoo\n" indented
```

## prints {"mode":"beautify"}: code

```
* foo
  
      foo
      	foo
```

## prints {"mode":"copy"}: code

```
* foo
   
      foo
      	foo


```
