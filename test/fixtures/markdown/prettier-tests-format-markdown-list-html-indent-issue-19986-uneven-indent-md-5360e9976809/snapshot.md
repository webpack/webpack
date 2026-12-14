## tokenizes: tokens

```
enter:list-ordered[0,81] enter:list-item[0,81] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,17] enter:data[3,17] exit:data[3,17] exit:chunk-text[3,17] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:chunk-text[22,45] enter:data[22,45] exit:data[22,45] exit:chunk-text[22,45] enter:chunk-text[49,71] enter:data[49,71] exit:data[49,71] exit:chunk-text[49,71] enter:chunk-text[75,80] enter:data[75,80] exit:data[75,80] exit:chunk-text[75,80] exit:list-item[0,81] exit:list-ordered[0,81] end=81
```

## parses: tree

```
Root[0,81]
  children: List[0,81] value=1 ordered
    children: ListItem[0,81] spread
      children[0]: Paragraph[3,18]
        children: Text[3,17] value="Enable images:"
      children[1]: Code[22,46] value=" <p align=\"center\">\n" indented
      children[2]: Html[49,81] value="   <img alt=\"example\">\n </p>\n"
```

## prints {"mode":"beautify"}: code

```
1. Enable images:
   
        <p align="center">
   
      <img alt="example">
    </p>

```

## prints {"mode":"copy"}: code

```
1. Enable images:

        <p align="center">
      <img alt="example">
    </p>

```
