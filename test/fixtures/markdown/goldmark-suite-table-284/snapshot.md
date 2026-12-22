## tokenizes: tokens

```
enter:list-unordered[0,38] enter:list-item[0,38] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,34] enter:link[2,34] enter:label-link[2,13] enter:label-marker[2,3] exit:label-marker[2,3] enter:label-text[3,12] enter:chunk-text[3,12] enter:data[3,12] exit:data[3,12] exit:chunk-text[3,12] exit:label-text[3,12] enter:label-marker[12,13] exit:label-marker[12,13] exit:label-link[2,13] enter:resource[13,34] enter:resource-destination[14,33] exit:resource-destination[14,33] exit:resource[13,34] exit:link[2,34] exit:chunk-text[2,34] enter:chunk-text[35,37] enter:data[35,37] exit:data[35,37] exit:chunk-text[35,37] exit:list-item[0,38] exit:list-unordered[0,38] end=38
```

## parses: tree

```
Root[0,38]
  children: List[0,38]
    children: ListItem[0,38]
      children: Paragraph[2,38]
        children[0]: Link[2,34] url[14,33]
          children: Text[3,12] value="Marketing"
        children[1]: Text[34,35] value="\n"
        children[2]: Text[35,37] value="--"
```

## prints {"mode":"beautify"}: code

```
- [Marketing](marketing/_index.md)
  \-\-
```

## prints {"mode":"copy"}: code

```
- [Marketing](marketing/_index.md)
--

```
