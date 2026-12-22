## tokenizes: tokens

```
enter:list-unordered[0,16] enter:list-item[0,16] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[4,15] enter:data[4,15] exit:data[4,15] exit:chunk-text[4,15] exit:list-item[0,16] exit:list-unordered[0,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:list-ordered[17,42] enter:list-item[17,42] enter:list-item-prefix[17,19] enter:list-item-value[17,18] exit:list-item-value[17,18] enter:list-item-marker[18,19] exit:list-item-marker[18,19] exit:list-item-prefix[17,19] enter:chunk-text[23,29] enter:data[23,29] exit:data[23,29] exit:chunk-text[23,29] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:chunk-text[34,41] enter:data[34,41] exit:data[34,41] exit:chunk-text[34,41] exit:list-item[17,42] exit:list-ordered[17,42] end=42
```

## parses: tree

```
Root[0,42]
  children[0]: List[0,16]
    children: ListItem[0,16]
      children: Html[4,16] value=" <!-- a -->\n"
  children[1]: List[17,42] value=1 ordered
    children: ListItem[17,42] spread
      children[0]: Html[23,30] value=" <div>\n"
      children[1]: Html[34,42] value=" </div>\n"
```

## prints {"mode":"beautify"}: code

```
-
   <!-- a -->

1.
    <div>
   
    </div>

```

## prints {"mode":"copy"}: code

```
-
   <!-- a -->

1.
    <div>

    </div>

```
