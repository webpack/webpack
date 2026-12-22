## tokenizes: tokens

```
enter:list-unordered[0,104] enter:list-item[0,50] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,9] enter:data[2,9] exit:data[2,9] exit:chunk-text[2,9] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:list-unordered[13,50] enter:list-item[13,27] enter:list-item-prefix[14,15] enter:list-item-marker[14,15] exit:list-item-marker[14,15] exit:list-item-prefix[14,15] enter:chunk-text[16,26] enter:data[16,26] exit:data[16,26] exit:chunk-text[16,26] exit:list-item[13,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:list-item[30,50] enter:list-item-prefix[31,32] enter:list-item-marker[31,32] exit:list-item-marker[31,32] exit:list-item-prefix[31,32] enter:chunk-text[33,49] enter:data[33,49] exit:data[33,49] exit:chunk-text[33,49] exit:list-item[30,50] exit:list-unordered[13,50] exit:list-item[0,50] enter:line-ending-blank[50,51] exit:line-ending-blank[50,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:list-item[52,104] enter:list-item-prefix[52,53] enter:list-item-marker[52,53] exit:list-item-marker[52,53] exit:list-item-prefix[52,53] enter:chunk-text[54,61] enter:data[54,61] exit:data[54,61] exit:chunk-text[54,61] enter:line-ending-blank[62,64] exit:line-ending-blank[62,64] enter:list-unordered[66,104] enter:list-item[66,80] enter:list-item-prefix[67,68] enter:list-item-marker[67,68] exit:list-item-marker[67,68] exit:list-item-prefix[67,68] enter:chunk-text[69,79] enter:data[69,79] exit:data[69,79] exit:chunk-text[69,79] exit:list-item[66,80] enter:line-ending-blank[81,82] exit:line-ending-blank[81,82] enter:list-item[84,104] enter:list-item-prefix[85,86] enter:list-item-marker[85,86] exit:list-item-marker[85,86] exit:list-item-prefix[85,86] enter:chunk-text[87,103] enter:data[87,103] exit:data[87,103] exit:chunk-text[87,103] exit:list-item[84,104] exit:list-unordered[66,104] exit:list-item[52,104] exit:list-unordered[0,104] enter:line-ending-blank[104,106] exit:line-ending-blank[104,106] end=106
```

## parses: tree

```
Root[0,106]
  children: List[0,104] spread
    children[0]: ListItem[0,50] spread
      children[0]: Paragraph[2,10]
        children: Text[2,9] value="A list."
      children[1]: List[13,50] spread
        children[0]: ListItem[13,27]
          children: Paragraph[16,27]
            children: Text[16,26] value="A sublist."
        children[1]: ListItem[30,50]
          children: Paragraph[33,50]
            children: Text[33,49] value="Another sublist."
    children[1]: ListItem[52,104] spread
      children[0]: Paragraph[54,62]
        children: Text[54,61] value="A list."
      children[1]: List[66,104] spread
        children[0]: ListItem[66,80]
          children: Paragraph[69,80]
            children: Text[69,79] value="A sublist."
        children[1]: ListItem[84,104]
          children: Paragraph[87,104]
            children: Text[87,103] value="Another sublist."
```

## prints {"mode":"beautify"}: code

```
* A list.
  
  * A sublist.
  
  * Another sublist.

* A list.
  
  * A sublist.
  
  * Another sublist.
```

## prints {"mode":"copy"}: code

```
* A list.

   * A sublist.

   * Another sublist.


* A list.
 
   * A sublist.
 
   * Another sublist.
 

```
