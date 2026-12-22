## tokenizes: tokens

```
enter:list-unordered[0,60] enter:list-item[0,60] enter:list-item-prefix[0,1] enter:list-item-marker[0,1] exit:list-item-marker[0,1] exit:list-item-prefix[0,1] enter:chunk-text[2,15] enter:strong[2,12] enter:attention-sequence[2,4] exit:attention-sequence[2,4] enter:chunk-text[4,10] enter:data[4,10] exit:data[4,10] exit:chunk-text[4,10] enter:attention-sequence[10,12] exit:attention-sequence[10,12] exit:strong[2,12] enter:data[12,15] exit:data[12,15] exit:chunk-text[2,15] enter:chunk-text[18,26] enter:data[18,26] exit:data[18,26] exit:chunk-text[18,26] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:chunk-text[30,39] enter:data[30,39] exit:data[30,39] exit:chunk-text[30,39] enter:chunk-text[41,50] enter:data[41,50] exit:data[41,50] exit:chunk-text[41,50] enter:chunk-text[51,59] enter:data[51,59] exit:data[51,59] exit:chunk-text[51,59] exit:list-item[0,60] exit:list-unordered[0,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:paragraph[61,70] enter:chunk-text[61,69] enter:data[61,69] exit:data[61,69] exit:chunk-text[61,69] exit:paragraph[61,70] end=70
```

## parses: tree

```
Root[0,70]
  children[0]: List[0,60]
    children: ListItem[0,60] spread
      children[0]: Paragraph[2,27]
        children[0]: Strong[2,12]
          children: Text[4,10] value="Header"
        children[1]: Text[12,13] value=":"
        children[2]: Break[13,16]
        children[3]: Text[18,26] value="new line"
      children[1]: Paragraph[30,60]
        children[0]: Text[30,39] value="two space"
        children[1]: Text[39,40] value="\n"
        children[2]: Text[41,50] value="one space"
        children[3]: Text[50,51] value="\n"
        children[4]: Text[51,59] value="no space"
  children[1]: Paragraph[61,70]
    children: Text[61,69] value="new line"
```

## prints {"mode":"beautify"}: code

```
- **Header**:\
  new line
  
  two space
  one space
  no space

new line
```

## prints {"mode":"copy"}: code

```
- **Header**:  
  new line

  two space
 one space
no space

new line

```
