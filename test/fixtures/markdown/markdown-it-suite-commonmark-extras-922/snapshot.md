## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] enter:line-ending-blank[7,8] exit:line-ending-blank[7,8] enter:paragraph[8,15] enter:chunk-text[8,14] enter:data[8,14] exit:data[8,14] exit:chunk-text[8,14] exit:paragraph[8,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,24] enter:chunk-text[16,23] enter:data[16,23] exit:data[16,23] exit:chunk-text[16,23] exit:paragraph[16,24] enter:line-ending-blank[24,25] exit:line-ending-blank[24,25] enter:paragraph[25,33] enter:chunk-text[25,32] enter:data[25,32] exit:data[25,32] exit:chunk-text[25,32] exit:paragraph[25,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:paragraph[34,42] enter:chunk-text[34,41] enter:data[34,41] exit:data[34,41] exit:chunk-text[34,41] exit:paragraph[34,42] enter:line-ending-blank[42,43] exit:line-ending-blank[42,43] enter:paragraph[43,51] enter:chunk-text[43,50] enter:data[43,50] exit:data[43,50] exit:chunk-text[43,50] exit:paragraph[43,51] end=51
```

## parses: tree

```
Root[0,51]
  children[0]: Paragraph[0,7]
    children: Text[0,6] value="a*a∇*a"
  children[1]: Paragraph[8,15]
    children: Text[8,14] value="a*∇a*a"
  children[2]: Paragraph[16,24]
    children: Text[16,23] value="a*a𝜵*a"
  children[3]: Paragraph[25,33]
    children: Text[25,32] value="a*𝜵a*a"
  children[4]: Paragraph[34,42]
    children: Text[34,41] value="a*𐬼a*a"
  children[5]: Paragraph[43,51]
    children: Text[43,50] value="a*a𐬼*a"
```

## prints {"mode":"beautify"}: code

```
a*a∇*a

a*∇a*a

a*a𝜵*a

a*𝜵a*a

a*𐬼a*a

a*a𐬼*a
```

## prints {"mode":"copy"}: code

```
a*a∇*a

a*∇a*a

a*a𝜵*a

a*𝜵a*a

a*𐬼a*a

a*a𐬼*a

```
