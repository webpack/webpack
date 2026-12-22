## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,3] exit:data[0,3] enter:emphasis[3,6] enter:attention-sequence[3,4] exit:attention-sequence[3,4] enter:chunk-text[4,5] enter:data[4,5] exit:data[4,5] exit:chunk-text[4,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[3,6] enter:data[6,7] exit:data[6,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,20] enter:chunk-text[9,19] enter:emphasis[9,19] enter:attention-sequence[9,10] exit:attention-sequence[9,10] enter:chunk-text[10,18] enter:data[10,18] exit:data[10,18] exit:chunk-text[10,18] enter:attention-sequence[18,19] exit:attention-sequence[18,19] exit:emphasis[9,19] exit:chunk-text[9,19] exit:paragraph[9,20] enter:line-ending-blank[20,21] exit:line-ending-blank[20,21] enter:paragraph[21,32] enter:chunk-text[21,31] enter:data[21,26] exit:data[21,26] enter:emphasis[26,31] enter:attention-sequence[26,27] exit:attention-sequence[26,27] enter:chunk-text[27,30] enter:data[27,30] exit:data[27,30] exit:chunk-text[27,30] enter:attention-sequence[30,31] exit:attention-sequence[30,31] exit:emphasis[26,31] exit:chunk-text[21,31] exit:paragraph[21,32] end=32
```

## parses: tree

```
Root[0,32]
  children[0]: Paragraph[0,8]
    children[0]: Text[0,3] value="**a"
    children[1]: Emphasis[3,6]
      children: Text[4,5] value="b"
    children[2]: Text[6,7] value="c"
  children[1]: Paragraph[9,20]
    children: Emphasis[9,19]
      children: Text[10,18] value="foo**bar"
  children[2]: Paragraph[21,32]
    children[0]: Text[21,26] value="*foo "
    children[1]: Emphasis[26,31]
      children: Text[27,30] value="bar"
```

## prints {"mode":"beautify"}: code

```
**a*b*c

*foo**bar*

*foo *bar*
```

## prints {"mode":"copy"}: code

```
**a*b*c

*foo**bar*

*foo *bar*

```
