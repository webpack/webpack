## tokenizes: tokens

```
enter:line-ending-blank[0,1] exit:line-ending-blank[0,1] enter:paragraph[1,10] enter:chunk-text[1,9] enter:data[1,9] exit:data[1,9] exit:chunk-text[1,9] exit:paragraph[1,10] enter:line-ending-blank[10,11] exit:line-ending-blank[10,11] enter:paragraph[11,20] enter:chunk-text[11,19] enter:data[11,19] exit:data[11,19] exit:chunk-text[11,19] exit:paragraph[11,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,30] enter:chunk-text[21,29] enter:data[21,29] exit:data[21,29] exit:chunk-text[21,29] exit:paragraph[21,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,40] enter:chunk-text[31,39] enter:data[31,39] exit:data[31,39] exit:chunk-text[31,39] exit:paragraph[31,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,51] enter:chunk-text[41,50] enter:data[41,50] exit:data[41,50] exit:chunk-text[41,50] exit:paragraph[41,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:paragraph[52,62] enter:chunk-text[52,61] enter:data[52,61] exit:data[52,61] exit:chunk-text[52,61] exit:paragraph[52,62] enter:line-ending-blank[62,63] exit:line-ending-blank[62,63] enter:paragraph[63,73] enter:chunk-text[63,72] enter:data[63,72] exit:data[63,72] exit:chunk-text[63,72] exit:paragraph[63,73] enter:line-ending-blank[73,74] exit:line-ending-blank[73,74] enter:paragraph[74,84] enter:chunk-text[74,83] enter:data[74,83] exit:data[74,83] exit:chunk-text[74,83] exit:paragraph[74,84] end=84
```

## parses: tree

```
Root[0,84]
  children[0]: Paragraph[1,10]
    children: Text[1,9] value="a**a«**a"
  children[1]: Paragraph[11,20]
    children: Text[11,19] value="a**»a**a"
  children[2]: Paragraph[21,30]
    children: Text[21,29] value="a**a∇**a"
  children[3]: Paragraph[31,40]
    children: Text[31,39] value="a**∇a**a"
  children[4]: Paragraph[41,51]
    children: Text[41,50] value="a**a𝜵**a"
  children[5]: Paragraph[52,62]
    children: Text[52,61] value="a**𝜵a**a"
  children[6]: Paragraph[63,73]
    children: Text[63,72] value="a**𐬻a**a"
  children[7]: Paragraph[74,84]
    children: Text[74,83] value="a**a𐬻**a"
```

## prints {"mode":"beautify"}: code

```
a**a«**a

a**»a**a

a**a∇**a

a**∇a**a

a**a𝜵**a

a**𝜵a**a

a**𐬻a**a

a**a𐬻**a
```

## prints {"mode":"copy"}: code

```

a**a«**a

a**»a**a

a**a∇**a

a**∇a**a

a**a𝜵**a

a**𝜵a**a

a**𐬻a**a

a**a𐬻**a

```
