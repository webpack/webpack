## tokenizes: tokens

```
enter:list-unordered[0,12] enter:list-item[0,12] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,11] enter:data[2,11] exit:data[2,11] exit:chunk-text[2,11] exit:list-item[0,12] exit:list-unordered[0,12] enter:atx-heading[12,29] enter:atx-heading-sequence[12,15] exit:atx-heading-sequence[12,15] enter:atx-heading-text[16,28] enter:chunk-text[16,28] enter:data[16,28] exit:data[16,28] exit:chunk-text[16,28] exit:atx-heading-text[16,28] exit:atx-heading[12,29] end=29
```

## parses: tree

```
Root[0,29]
  children[0]: List[0,12]
    children: ListItem[0,12]
      children: Paragraph[2,12]
        children: Text[2,11] value="Something"
  children[1]: Heading[12,29] value=3
    children: Text[16,28] value="Some heading"
```

## prints {"mode":"beautify"}: code

```
* Something

### Some heading
```

## prints {"mode":"copy"}: code

```
* Something
### Some heading

```
