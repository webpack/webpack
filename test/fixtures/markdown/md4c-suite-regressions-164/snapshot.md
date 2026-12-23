## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:list-unordered[7,17] enter:list-item[7,17] enter:list-item-prefix[7,8] enter:list-item-marker[7,8] exit:list-item-marker[7,8] exit:list-item-prefix[7,8] enter:chunk-text[9,11] enter:data[9,11] exit:data[9,11] exit:chunk-text[9,11] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:chunk-text[15,16] enter:data[15,16] exit:data[15,16] exit:chunk-text[15,16] exit:list-item[7,17] exit:list-unordered[7,17] end=17
```

## parses: tree

```
Root[0,17]
  children[0]: Definition[0,7] name="x" value="x" url[5,6]
  children[1]: List[7,17]
    children: ListItem[7,17]
      children: Html[9,17] value="<?\n\nx\n"
```

## prints {"mode":"beautify"}: code

```
[x]: x

- <?
  
  x

```

## prints {"mode":"copy"}: code

```
[x]:
x
- <?

  x

```
