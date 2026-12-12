## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,8] exit:data[0,8] exit:chunk-text[0,8] exit:paragraph[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:list-unordered[10,32] enter:list-item[10,21] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,20] enter:data[12,20] exit:data[12,20] exit:chunk-text[12,20] exit:list-item[10,21] enter:list-item[21,32] enter:list-item-prefix[21,22] enter:list-item-marker[21,22] exit:list-item-marker[21,22] exit:list-item-prefix[21,22] enter:chunk-text[23,31] enter:data[23,31] exit:data[23,31] exit:chunk-text[23,31] exit:list-item[21,32] exit:list-unordered[10,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:paragraph[33,54] enter:chunk-text[33,53] enter:data[33,53] exit:data[33,53] exit:chunk-text[33,53] exit:paragraph[33,54] end=54
```

## parses: tree

```
Root[0,54]
  children[0]: Paragraph[0,9]
    children: Text[0,8] value="~~gone~~"
  children[1]: List[10,32]
    children[0]: ListItem[10,21]
      children: Paragraph[12,21]
        children: Text[12,20] value="[x] done"
    children[1]: ListItem[21,32]
      children: Paragraph[23,32]
        children: Text[23,31] value="[ ] todo"
  children[2]: Paragraph[33,54]
    children[0]: Text[33,38] value="|a|b|"
    children[1]: Text[38,39] value="\n"
    children[2]: Text[39,47] value="|:-|:-:|"
    children[3]: Text[47,48] value="\n"
    children[4]: Text[48,53] value="|1|2|"
```

## prints {"mode":"beautify"}: code

```
~~gone~~

- [x] done
- [ ] todo

|a|b|
|:-|:-:|
|1|2|
```

## prints {"mode":"minify","dialect":"gfm"}: code

```
~~gone~~

- [x] done
- [ ] todo

| a | b |
| :--- | :---: |
| 1 | 2 |
```

## parses {"entry":"parseMarkdown","options":{"dialect":"gfm"}}: tree

```
Root[0,54]
  children[0]: Paragraph[0,9]
    children: Delete[0,8]
      children: Text[2,6] value="gone"
  children[1]: List[10,32]
    children[0]: ListItem[10,21] task
      children: Paragraph[12,21]
        children: Text[16,20] value="done"
    children[1]: ListItem[21,32] task
      children: Paragraph[23,32]
        children: Text[27,31] value="todo"
  children[2]: Table[33,54] value="left,center"
    children[0]: TableRow[33,39]
      children[0]: TableCell[34,35]
        children: Text[34,35] value="a"
      children[1]: TableCell[36,37]
        children: Text[36,37] value="b"
    children[1]: TableRow[48,54]
      children[0]: TableCell[49,50]
        children: Text[49,50] value="1"
      children[1]: TableCell[51,52]
        children: Text[51,52] value="2"
```

## prints {"mode":"copy"}: code

```
~~gone~~

- [x] done
- [ ] todo

|a|b|
|:-|:-:|
|1|2|

```
