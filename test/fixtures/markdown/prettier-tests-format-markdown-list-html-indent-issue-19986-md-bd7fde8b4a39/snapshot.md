## tokenizes: tokens

```
enter:list-ordered[0,119] enter:list-item[0,105] enter:list-item-prefix[0,2] enter:list-item-value[0,1] exit:list-item-value[0,1] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[0,2] enter:chunk-text[3,17] enter:data[3,17] exit:data[3,17] exit:chunk-text[3,17] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:chunk-text[22,30] enter:data[22,23] exit:data[22,23] enter:data[23,26] exit:data[23,26] enter:data[26,30] exit:data[26,30] exit:chunk-text[22,30] enter:chunk-text[34,37] enter:data[34,37] exit:data[34,37] exit:chunk-text[34,37] enter:chunk-text[41,45] enter:data[41,42] exit:data[41,42] enter:data[42,45] exit:data[42,45] exit:chunk-text[41,45] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:chunk-text[50,69] enter:data[50,69] exit:data[50,69] exit:chunk-text[50,69] enter:chunk-text[73,95] enter:data[73,95] exit:data[73,95] exit:chunk-text[73,95] enter:chunk-text[99,104] enter:data[99,104] exit:data[99,104] exit:chunk-text[99,104] exit:list-item[0,105] enter:line-ending-blank[105,106] exit:line-ending-blank[105,106] enter:list-item[106,119] enter:list-item-prefix[106,108] enter:list-item-value[106,107] exit:list-item-value[106,107] enter:list-item-marker[107,108] exit:list-item-marker[107,108] exit:list-item-prefix[106,108] enter:chunk-text[109,118] enter:data[109,118] exit:data[109,118] exit:chunk-text[109,118] exit:list-item[106,119] exit:list-ordered[0,119] end=119
```

## parses: tree

```
Root[0,119]
  children: List[0,119] value=1 ordered spread
    children[0]: ListItem[0,105] spread
      children[0]: Paragraph[3,18]
        children: Text[3,17] value="Enable images:"
      children[1]: Code[22,46] name="json" value="{}\n" lang[26,30]
      children[2]: Html[50,105] value=" <p align=\"center\">\n   <img alt=\"example\">\n </p>\n"
    children[1]: ListItem[106,119]
      children: Paragraph[109,119]
        children: Text[109,118] value="Continue."
```

## prints {"mode":"beautify"}: code

````
1. Enable images:
   
   ```json
   {}
   ```
   
    <p align="center">
      <img alt="example">
    </p>

2. Continue.
````

## prints {"mode":"copy"}: code

````
1. Enable images:

    ```json
    {}
    ```

    <p align="center">
      <img alt="example">
    </p>

2. Continue.

````
