## tokenizes: tokens

```
enter:list-unordered[0,32] enter:list-item[0,32] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:chunk-text[9,12] enter:data[9,12] exit:data[9,12] exit:chunk-text[9,12] enter:chunk-text[15,18] enter:data[15,18] exit:data[15,18] exit:chunk-text[15,18] enter:chunk-text[21,25] enter:data[21,25] exit:data[21,25] exit:chunk-text[21,25] enter:chunk-text[27,31] enter:data[27,31] exit:data[27,31] exit:chunk-text[27,31] exit:list-item[0,32] exit:list-unordered[0,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:list-unordered[33,69] enter:list-item[33,69] enter:list-item-prefix[33,34] enter:list-item-marker[33,34] exit:list-item-marker[33,34] exit:list-item-prefix[33,34] enter:chunk-text[35,40] enter:data[35,40] exit:data[35,40] exit:chunk-text[35,40] enter:chunk-text[43,46] enter:data[43,46] exit:data[43,46] exit:chunk-text[43,46] enter:chunk-text[49,55] enter:data[49,55] exit:data[49,55] exit:chunk-text[49,55] enter:chunk-text[58,62] enter:data[58,62] exit:data[58,62] exit:chunk-text[58,62] enter:chunk-text[64,68] enter:data[64,68] exit:data[64,68] exit:chunk-text[64,68] exit:list-item[33,69] exit:list-unordered[33,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:list-unordered[70,98] enter:list-item[70,98] enter:list-item-prefix[70,71] enter:list-item-marker[70,71] exit:list-item-marker[70,71] exit:list-item-prefix[70,71] enter:chunk-text[72,77] enter:data[72,77] exit:data[72,77] exit:chunk-text[72,77] enter:chunk-text[80,83] enter:data[80,83] exit:data[80,83] exit:chunk-text[80,83] enter:line-ending-blank[84,85] exit:line-ending-blank[84,85] enter:chunk-text[87,91] enter:data[87,91] exit:data[87,91] exit:chunk-text[87,91] enter:chunk-text[93,97] enter:data[93,97] exit:data[93,97] exit:chunk-text[93,97] exit:list-item[70,98] exit:list-unordered[70,98] end=98
```

## parses: tree

````
Root[0,98]
  children[0]: List[0,32]
    children: ListItem[0,32]
      children[0]: Html[2,19] value="<!--\n```\n-->\n"
      children[1]: Paragraph[21,32]
        children[0]: Text[21,25] value="para"
        children[1]: Text[25,26] value="\n"
        children[2]: Text[27,31] value="lazy"
  children[1]: List[33,69]
    children: ListItem[33,69]
      children[0]: Html[35,56] value="<pre>\n~~~\n</pre>\n"
      children[1]: Paragraph[58,69]
        children[0]: Text[58,62] value="para"
        children[1]: Text[62,63] value="\n"
        children[2]: Text[64,68] value="lazy"
  children[2]: List[70,98]
    children: ListItem[70,98] spread
      children[0]: Html[72,84] value="<div>\n```\n"
      children[1]: Paragraph[87,98]
        children[0]: Text[87,91] value="para"
        children[1]: Text[91,92] value="\n"
        children[2]: Text[93,97] value="lazy"
````

## prints {"mode":"beautify"}: code

````
- <!--
  ```
  -->
  para
  lazy

* <pre>
  ~~~
  </pre>
  para
  lazy

+ <div>
  ```
  
  para
  lazy

````

## prints {"mode":"copy"}: code

````
- <!--
  ```
  -->
  para
 lazy

* <pre>
  ~~~
  </pre>
  para
 lazy

+ <div>
  ```

  para
 lazy

````
