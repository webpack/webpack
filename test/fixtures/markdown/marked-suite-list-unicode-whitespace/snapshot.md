## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:list-unordered[1,6] enter:list-item[1,6] enter:list-item-prefix[1,2] enter:list-item-marker[1,2] exit:list-item-marker[1,2] exit:list-item-prefix[1,2] enter:chunk-text[3,5] enter:data[3,5] exit:data[3,5] exit:chunk-text[3,5] exit:list-item[1,6] exit:list-unordered[1,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:thematic-break[7,11] exit:thematic-break[7,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:list-unordered[12,16] enter:list-item[12,16] enter:list-item-prefix[12,13] enter:list-item-marker[12,13] exit:list-item-marker[12,13] exit:list-item-prefix[12,13] enter:chunk-text[14,15] enter:data[14,15] exit:data[14,15] exit:chunk-text[14,15] exit:list-item[12,16] exit:list-unordered[12,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,19] enter:chunk-text[17,18] enter:data[17,18] exit:data[17,18] exit:chunk-text[17,18] exit:paragraph[17,19] enter:list-unordered[19,23] enter:list-item[19,23] enter:list-item-prefix[19,20] enter:list-item-marker[19,20] exit:list-item-marker[19,20] exit:list-item-prefix[19,20] enter:chunk-text[21,22] enter:data[21,22] exit:data[21,22] exit:chunk-text[21,22] exit:list-item[19,23] exit:list-unordered[19,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:thematic-break[24,28] exit:thematic-break[24,28] enter:line-ending-blank[28,29] exit:line-ending-blank[28,29] enter:list-unordered[29,39] enter:list-item[29,39] enter:list-item-prefix[29,30] enter:list-item-marker[29,30] exit:list-item-marker[29,30] exit:list-item-prefix[29,30] enter:chunk-text[31,32] enter:data[31,32] exit:data[31,32] exit:chunk-text[31,32] enter:chunk-text[35,36] enter:data[35,36] exit:data[35,36] exit:chunk-text[35,36] enter:chunk-text[37,38] enter:data[37,38] exit:data[37,38] exit:chunk-text[37,38] exit:list-item[29,39] exit:list-unordered[29,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:thematic-break[40,44] exit:thematic-break[40,44] enter:line-ending-blank[44,45] exit:line-ending-blank[44,45] enter:list-unordered[45,54] enter:list-item[45,54] enter:list-item-prefix[45,46] enter:list-item-marker[45,46] exit:list-item-marker[45,46] exit:list-item-prefix[45,46] enter:chunk-text[47,48] enter:data[47,48] exit:data[47,48] exit:chunk-text[47,48] enter:line-ending-blank[49,50] exit:line-ending-blank[49,50] enter:chunk-text[52,53] enter:data[52,53] exit:data[52,53] exit:chunk-text[52,53] exit:list-item[45,54] exit:list-unordered[45,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:thematic-break[55,59] exit:thematic-break[55,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:list-unordered[60,65] enter:list-item[60,65] enter:list-item-prefix[60,61] enter:list-item-marker[60,61] exit:list-item-marker[60,61] exit:list-item-prefix[60,61] enter:chunk-text[62,64] enter:data[62,64] exit:data[62,64] exit:chunk-text[62,64] exit:list-item[60,65] exit:list-unordered[60,65] enter:paragraph[65,67] enter:chunk-text[65,66] enter:data[65,66] exit:data[65,66] exit:chunk-text[65,66] exit:paragraph[65,67] enter:line-ending-blank[67,68] exit:line-ending-blank[67,68] enter:thematic-break[68,72] exit:thematic-break[68,72] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:list-unordered[73,84] enter:list-item[73,77] enter:list-item-prefix[73,74] enter:list-item-marker[73,74] exit:list-item-marker[73,74] exit:list-item-prefix[73,74] enter:chunk-text[75,76] enter:data[75,76] exit:data[75,76] exit:chunk-text[75,76] exit:list-item[73,77] enter:line-ending-blank[77,79] exit:line-ending-blank[77,79] enter:list-item[79,84] enter:list-item-prefix[79,80] enter:list-item-marker[79,80] exit:list-item-marker[79,80] exit:list-item-prefix[79,80] enter:chunk-text[81,83] enter:data[81,83] exit:data[81,83] exit:chunk-text[81,83] exit:list-item[79,84] exit:list-unordered[73,84] end=84
```

## parses: tree

```
Root[0,84]
  children[0]: List[1,6]
    children: ListItem[1,6]
      children: Paragraph[3,6]
        children: Text[3,5] value="a "
  children[1]: ThematicBreak[7,11]
  children[2]: List[12,16]
    children: ListItem[12,16]
      children: Paragraph[14,16]
        children: Text[14,15] value="a"
  children[3]: Paragraph[17,19]
    children: Text[17,18] value=" "
  children[4]: List[19,23]
    children: ListItem[19,23]
      children: Paragraph[21,23]
        children: Text[21,22] value="b"
  children[5]: ThematicBreak[24,28]
  children[6]: List[29,39]
    children: ListItem[29,39]
      children: Paragraph[31,39]
        children[0]: Text[31,32] value="a"
        children[1]: Text[32,33] value="\n"
        children[2]: Text[35,36] value=" "
        children[3]: Text[36,37] value="\n"
        children[4]: Text[37,38] value="b"
  children[7]: ThematicBreak[40,44]
  children[8]: List[45,54]
    children: ListItem[45,54] spread
      children[0]: Paragraph[47,49]
        children: Text[47,48] value=" "
      children[1]: Paragraph[52,54]
        children: Text[52,53] value="b"
  children[9]: ThematicBreak[55,59]
  children[10]: List[60,67]
    children: ListItem[60,67]
      children: Blockquote[62,67]
        children: Paragraph[63,67]
          children[0]: Text[63,64] value=" "
          children[1]: Text[64,65] value="\n"
          children[2]: Text[65,66] value="b"
  children[11]: ThematicBreak[68,72]
  children[12]: List[73,84] spread
    children[0]: ListItem[73,77]
      children: Paragraph[75,77]
        children: Text[75,76] value="a"
    children[1]: ListItem[79,84]
      children: Paragraph[81,84]
        children: Text[81,82] value="b"
```

## prints {"mode":"beautify"}: code

```
- a 

***

- a

 

- b

***

- a
   
  b

***

-  
  
  b

***

- >  
  > b

***

- a

- b
```

## prints {"mode":"copy"}: code

```

- a 

---

- a

 
- b

---

- a
   
b

---

-  

  b

---

- > 
b

---

- a
	
- b	

```
