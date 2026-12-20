## tokenizes: tokens

```
enter:list-unordered[0,589] enter:list-item[0,303] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,103] enter:data[2,103] exit:data[2,103] exit:chunk-text[2,103] enter:line-ending-blank[104,105] exit:line-ending-blank[104,105] enter:list-unordered[107,208] enter:list-item[107,208] enter:list-item-prefix[110,111] enter:list-item-marker[110,111] exit:list-item-marker[110,111] exit:list-item-prefix[110,111] enter:chunk-text[112,207] enter:data[112,207] exit:data[112,207] exit:chunk-text[112,207] exit:list-item[107,208] exit:list-unordered[107,208] enter:line-ending-blank[208,209] exit:line-ending-blank[208,209] enter:chunk-text[211,302] enter:data[211,302] exit:data[211,302] exit:chunk-text[211,302] exit:list-item[0,303] enter:line-ending-blank[303,304] exit:line-ending-blank[303,304] enter:list-item[304,589] enter:list-item-prefix[304,305] enter:list-item-marker[304,305] exit:list-item-marker[304,305] exit:list-item-prefix[304,305] enter:chunk-text[306,397] enter:data[306,397] exit:data[306,397] exit:chunk-text[306,397] enter:line-ending-blank[398,399] exit:line-ending-blank[398,399] enter:list-unordered[401,494] enter:list-item[401,494] enter:list-item-prefix[404,405] enter:list-item-marker[404,405] exit:list-item-marker[404,405] exit:list-item-prefix[404,405] enter:chunk-text[406,493] enter:data[406,493] exit:data[406,493] exit:chunk-text[406,493] exit:list-item[401,494] exit:list-unordered[401,494] enter:line-ending-blank[494,495] exit:line-ending-blank[494,495] enter:chunk-text[497,588] enter:data[497,588] exit:data[497,588] exit:chunk-text[497,588] exit:list-item[304,589] exit:list-unordered[0,589] end=589
```

## parses: tree

```
Root[0,589]
  children: List[0,589] spread
    children[0]: ListItem[0,303] spread
      children[0]: Paragraph[2,104]
        children: Text[2,103] value="parent list item parent list item parent list item parent list item parent list item parent list item"
      children[1]: List[107,208]
        children: ListItem[107,208]
          children: Paragraph[112,208]
            children: Text[112,207] value="child list item child list item child list item child list item child list item child list item"
      children[2]: Paragraph[211,303]
        children: Text[213,302] value="paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph"
    children[1]: ListItem[304,589] spread
      children[0]: Paragraph[306,398]
        children: Text[306,397] value="[x] parent task list item parent task list item parent task list item parent task list item"
      children[1]: List[401,494]
        children: ListItem[401,494]
          children: Paragraph[406,494]
            children: Text[406,493] value="[x] child task list item child task list item child task list item child task list item"
      children[2]: Paragraph[497,589]
        children: Text[499,588] value="paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph"
```

## prints {"mode":"beautify"}: code

```
* parent list item parent list item parent list item parent list item parent list item parent list item
  
  * child list item child list item child list item child list item child list item child list item
  
  paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph

* [x] parent task list item parent task list item parent task list item parent task list item
  
  * [x] child task list item child task list item child task list item child task list item
  
  paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph
```

## prints {"mode":"copy"}: code

```
* parent list item parent list item parent list item parent list item parent list item parent list item

     * child list item child list item child list item child list item child list item child list item

    paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph

* [x] parent task list item parent task list item parent task list item parent task list item

     * [x] child task list item child task list item child task list item child task list item

    paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph paragraph

```
