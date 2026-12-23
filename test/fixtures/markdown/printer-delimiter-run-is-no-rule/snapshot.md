## tokenizes: tokens

```
enter:paragraph[0,15] enter:chunk-text[0,14] enter:data[0,3] exit:data[0,3] enter:emphasis[3,14] enter:attention-sequence[3,4] exit:attention-sequence[3,4] enter:chunk-text[4,13] enter:data[4,5] exit:data[4,5] enter:emphasis[5,13] enter:attention-sequence[5,6] exit:attention-sequence[5,6] enter:chunk-text[6,12] enter:strong[6,11] enter:attention-sequence[6,8] exit:attention-sequence[6,8] enter:chunk-text[8,9] enter:data[8,9] exit:data[8,9] exit:chunk-text[8,9] enter:attention-sequence[9,11] exit:attention-sequence[9,11] exit:strong[6,11] enter:data[11,12] exit:data[11,12] exit:chunk-text[6,12] enter:attention-sequence[12,13] exit:attention-sequence[12,13] exit:emphasis[5,13] exit:chunk-text[4,13] enter:attention-sequence[13,14] exit:attention-sequence[13,14] exit:emphasis[3,14] exit:chunk-text[0,14] exit:paragraph[0,15] enter:line-ending-blank[15,16] exit:line-ending-blank[15,16] enter:paragraph[16,50] enter:chunk-text[16,49] enter:data[16,19] exit:data[16,19] enter:strong[19,34] enter:attention-sequence[19,21] exit:attention-sequence[19,21] enter:chunk-text[21,32] enter:strong[21,32] enter:attention-sequence[21,23] exit:attention-sequence[21,23] enter:chunk-text[23,30] enter:strong[23,30] enter:attention-sequence[23,25] exit:attention-sequence[23,25] enter:chunk-text[25,28] enter:data[25,28] exit:data[25,28] exit:chunk-text[25,28] enter:attention-sequence[28,30] exit:attention-sequence[28,30] exit:strong[23,30] exit:chunk-text[23,30] enter:attention-sequence[30,32] exit:attention-sequence[30,32] exit:strong[21,32] exit:chunk-text[21,32] enter:attention-sequence[32,34] exit:attention-sequence[32,34] exit:strong[19,34] enter:data[34,44] exit:data[34,44] enter:emphasis[44,49] enter:attention-sequence[44,45] exit:attention-sequence[44,45] enter:chunk-text[45,48] enter:data[45,48] exit:data[45,48] exit:chunk-text[45,48] enter:attention-sequence[48,49] exit:attention-sequence[48,49] exit:emphasis[44,49] exit:chunk-text[16,49] exit:paragraph[16,50] end=50
```

## parses: tree

```
Root[0,50]
  children[0]: Paragraph[0,15]
    children[0]: Text[0,3] value="***"
    children[1]: Emphasis[3,14]
      children[0]: Text[4,5] value="-"
      children[1]: Emphasis[5,13]
        children[0]: Strong[6,11]
          children: Text[8,9] value="é"
        children[1]: Text[11,12] value="`"
  children[1]: Paragraph[16,50]
    children[0]: Text[16,19] value="foo"
    children[1]: Strong[19,34]
      children: Strong[21,32]
        children: Strong[23,30]
          children: Text[25,28] value="bar"
    children[2]: Text[34,40] value="***baz"
    children[3]: Text[40,41] value="\n"
    children[4]: Text[41,44] value="***"
    children[5]: Emphasis[44,49]
      children: Text[45,48] value="foo"
```

## prints {"mode":"beautify"}: code

```
****-***é**`**

foo******bar*********baz
****foo*
```

## prints {"mode":"copy"}: code

```
****-***é**`**

foo******bar*********baz
****foo*

```
