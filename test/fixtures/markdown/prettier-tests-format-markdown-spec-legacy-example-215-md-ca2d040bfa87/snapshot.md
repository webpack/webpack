## tokenizes: tokens

```
enter:list-unordered[0,6] enter:list-item[0,6] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,5] enter:data[2,5] exit:data[2,5] exit:chunk-text[2,5] exit:list-item[0,6] exit:list-unordered[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,11] enter:chunk-text[7,10] enter:data[7,10] exit:data[7,10] exit:chunk-text[7,10] exit:paragraph[7,11] end=11
```

## parses: tree

```
Root[0,11]
  children[0]: List[0,6]
    children: ListItem[0,6]
      children: Paragraph[2,6]
        children: Text[2,5] value="one"
  children[1]: Paragraph[7,11]
    children: Text[7,10] value="two"
```

## prints {"mode":"beautify"}: code

```
- one

two
```

## prints {"mode":"copy"}: code

```
- one

two

```
