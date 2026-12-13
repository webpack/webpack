## tokenizes: tokens

```
enter:list-unordered[0,51] enter:list-item[0,51] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:chunk-text[7,10] enter:data[7,10] exit:data[7,10] exit:chunk-text[7,10] enter:chunk-text[13,18] enter:data[13,18] exit:data[13,18] exit:chunk-text[13,18] enter:chunk-text[21,26] enter:data[21,26] exit:data[21,26] exit:chunk-text[21,26] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:chunk-text[30,35] enter:data[30,35] exit:data[30,35] exit:chunk-text[30,35] enter:chunk-text[38,41] enter:data[38,41] exit:data[38,41] exit:chunk-text[38,41] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:thematic-break[45,51] exit:thematic-break[45,51] exit:list-item[0,51] exit:list-unordered[0,51] end=51
```

## parses: tree

```
Root[0,51]
  children: List[0,51]
    children: ListItem[0,51] spread
      children[0]: Paragraph[2,4]
        children: Text[2,3] value="a"
      children[1]: Code[7,42] value="<div>\n* * *\n\n- - -\n"
      children[2]: ThematicBreak[45,51]
```

## prints {"mode":"beautify"}: code

````
- a
  
  ```
  <div>
  * * *
  
  - - -
  ```
  
  ***
````

## prints {"mode":"copy"}: code

```
- a

  ~~~
  <div>
  * * *

  - - -
  ~~~

  * * *

```
