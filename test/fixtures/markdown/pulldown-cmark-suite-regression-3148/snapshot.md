## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:list-unordered[10,12] enter:list-item[10,12] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] exit:list-item[10,12] exit:list-unordered[10,12] exit:list-item[0,12] exit:list-unordered[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,38] enter:chunk-text[13,37] enter:data[13,37] exit:data[13,37] exit:chunk-text[13,37] exit:paragraph[13,38] end=38
```

## parses: tree

```
Root[0,38]
  children[0]: List[0,12]
    children: ListItem[0,12]
      children: Heading[2,12] value=2 setext
        children[0]: LinkReference[2,5] name="x" value="x"
          children: Text[3,4] value="x"
        children[1]: Text[5,7] value=" a"
  children[1]: Definition[13,38] name="x" value="x" url[18,37]
```

## prints {"mode":"beautify"}: code

```
- [x] a
  ---

[x]: https://example.com
```

## prints {"mode":"copy"}: code

```
- [x] a
  -

[x]: https://example.com

```
