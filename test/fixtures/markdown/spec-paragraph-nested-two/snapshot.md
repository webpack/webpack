## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:list-unordered[6,15] enter:list-item[6,15] enter:list-item-prefix[6,7] enter:list-item-marker[6,7] exit:list-item-marker[6,7] exit:list-item-prefix[6,7] enter:chunk-text[8,14] enter:data[8,14] exit:data[8,14] exit:chunk-text[8,14] exit:list-item[6,15] exit:list-unordered[6,15] end=15
```

## parses: tree

```
Root[0,15]
  children[0]: Paragraph[0,5]
    children: Text[0,4] value="para"
  children[1]: List[6,15]
    children: ListItem[6,15]
      children: List[8,15] value=2 ordered
        children: ListItem[8,15]
          children: Paragraph[11,15]
            children: Text[11,14] value="foo"
```

## prints {"mode":"beautify"}: code

```
para

- 2. foo
```

## prints {"mode":"copy"}: code

```
para

- 2. foo

```
