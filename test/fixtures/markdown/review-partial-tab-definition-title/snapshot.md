## tokenizes: tokens

```
enter:list-unordered[0,34] enter:list-item[0,34] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,18] enter:data[2,18] exit:data[2,18] exit:chunk-text[2,18] enter:chunk-text[20,27] enter:data[20,27] exit:data[20,27] exit:chunk-text[20,27] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:chunk-text[30,33] enter:data[30,33] exit:data[30,33] exit:chunk-text[30,33] exit:list-item[0,34] exit:list-unordered[0,34] end=34
```

## parses: tree

```
Root[0,34]
  children: List[0,34]
    children: ListItem[0,34] spread
      children[0]: Definition[2,28] name="x" value="x" url[7,11] title[13,26]
      children[1]: Paragraph[30,34]
        children: LinkReference[30,33] name="x" value="x"
          children: Text[31,32] value="x"
```

## prints {"mode":"beautify"}: code

```
- [x]: /url "first&#10;second"
  
  [x]
```

## prints {"mode":"copy"}: code

```
-	[x]: /url "first
	second"

	[x]

```
