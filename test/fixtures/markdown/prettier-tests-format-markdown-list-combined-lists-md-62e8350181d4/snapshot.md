## tokenizes: tokens

```
enter:list-unordered[0,60] enter:list-item[0,9] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] exit:list-item[0,9] enter:line-ending-blank[9,10] exit:line-ending-blank[9,10] enter:list-item[10,19] enter:list-item-prefix[10,11] enter:list-item-marker[10,11] exit:list-item-marker[10,11] exit:list-item-prefix[10,11] enter:chunk-text[12,18] enter:data[12,18] exit:data[12,18] exit:chunk-text[12,18] exit:list-item[10,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:list-item[21,30] enter:list-item-prefix[21,22] enter:list-item-marker[21,22] exit:list-item-marker[21,22] exit:list-item-prefix[21,22] enter:chunk-text[23,29] enter:data[23,29] exit:data[23,29] exit:chunk-text[23,29] exit:list-item[21,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:list-item[31,40] enter:list-item-prefix[31,32] enter:list-item-marker[31,32] exit:list-item-marker[31,32] exit:list-item-prefix[31,32] enter:chunk-text[33,39] enter:data[33,39] exit:data[33,39] exit:chunk-text[33,39] exit:list-item[31,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:line-ending-blank[41,42] exit:line-ending-blank[41,42] enter:list-item[42,51] enter:list-item-prefix[42,43] enter:list-item-marker[42,43] exit:list-item-marker[42,43] exit:list-item-prefix[42,43] enter:chunk-text[44,50] enter:data[44,50] exit:data[44,50] exit:chunk-text[44,50] exit:list-item[42,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:list-item[52,60] enter:list-item-prefix[52,53] enter:list-item-marker[52,53] exit:list-item-marker[52,53] exit:list-item-prefix[52,53] enter:chunk-text[54,60] enter:data[54,60] exit:data[54,60] exit:chunk-text[54,60] exit:list-item[52,60] exit:list-unordered[0,60] end=60
```

## parses: tree

```
Root[0,60]
  children: List[0,60] spread
    children[0]: ListItem[0,9]
      children: Paragraph[2,9]
        children: Text[2,8] value="hello1"
    children[1]: ListItem[10,19]
      children: Paragraph[12,19]
        children: Text[12,18] value="hello2"
    children[2]: ListItem[21,30]
      children: Paragraph[23,30]
        children: Text[23,29] value="hello3"
    children[3]: ListItem[31,40]
      children: Paragraph[33,40]
        children: Text[33,39] value="hello4"
    children[4]: ListItem[42,51]
      children: Paragraph[44,51]
        children: Text[44,50] value="hello5"
    children[5]: ListItem[52,60]
      children: Paragraph[54,60]
        children: Text[54,60] value="hello6"
```

## prints {"mode":"beautify"}: code

```
* hello1

* hello2

* hello3

* hello4

* hello5

* hello6
```

## prints {"mode":"copy"}: code

```
* hello1

* hello2


* hello3

* hello4


* hello5

* hello6
```
