## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,2] exit:data[0,2] enter:hard-break-trailing[2,5] exit:hard-break-trailing[2,5] enter:data[5,7] exit:data[5,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,16] enter:chunk-text[9,15] enter:data[9,10] exit:data[9,10] enter:hard-break-trailing[10,13] exit:hard-break-trailing[10,13] enter:data[13,15] exit:data[13,15] exit:chunk-text[9,15] exit:paragraph[9,16] enter:line-ending-blank[16,17] exit:line-ending-blank[16,17] enter:paragraph[17,27] enter:chunk-text[17,26] enter:emphasis[17,21] enter:attention-sequence[17,18] exit:attention-sequence[17,18] enter:chunk-text[18,20] enter:data[18,20] exit:data[18,20] exit:chunk-text[18,20] enter:attention-sequence[20,21] exit:attention-sequence[20,21] exit:emphasis[17,21] enter:data[21,22] exit:data[21,22] enter:hard-break-trailing[22,25] exit:hard-break-trailing[22,25] enter:data[25,26] exit:data[25,26] exit:chunk-text[17,26] exit:paragraph[17,27] end=27
```

## parses: tree

```
Root[0,27]
  children[0]: Paragraph[0,8]
    children[0]: Text[0,2] value="**"
    children[1]: Break[2,5]
    children[2]: Text[5,7] value="a*"
  children[1]: Paragraph[9,16]
    children[0]: Text[9,10] value="_"
    children[1]: Break[10,13]
    children[2]: Text[13,15] value="a_"
  children[2]: Paragraph[17,27]
    children[0]: Emphasis[17,21]
      children: Text[18,20] value="a_"
    children[1]: Text[21,22] value="*"
    children[2]: Break[22,25]
    children[3]: Text[25,26] value="b"
```

## prints {"mode":"beautify"}: code

```
**  
a*

_  
a_

*a_**  
b
```

## prints {"mode":"copy"}: code

```
**  
a*

_  
a_

*a_**  
b

```
