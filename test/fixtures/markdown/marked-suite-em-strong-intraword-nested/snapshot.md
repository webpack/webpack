## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,1] exit:data[0,1] enter:strong[1,12] enter:attention-sequence[1,3] exit:attention-sequence[1,3] enter:chunk-text[3,10] enter:data[3,5] exit:data[3,5] enter:emphasis[5,8] enter:attention-sequence[5,6] exit:attention-sequence[5,6] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] enter:attention-sequence[7,8] exit:attention-sequence[7,8] exit:emphasis[5,8] enter:data[8,10] exit:data[8,10] exit:chunk-text[3,10] enter:attention-sequence[10,12] exit:attention-sequence[10,12] exit:strong[1,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,32] enter:chunk-text[14,31] enter:data[14,16] exit:data[14,16] enter:strong[16,30] enter:attention-sequence[16,18] exit:attention-sequence[16,18] enter:chunk-text[18,28] enter:data[18,21] exit:data[18,21] enter:emphasis[21,25] enter:attention-sequence[21,22] exit:attention-sequence[21,22] enter:chunk-text[22,24] enter:data[22,24] exit:data[22,24] exit:chunk-text[22,24] enter:attention-sequence[24,25] exit:attention-sequence[24,25] exit:emphasis[21,25] enter:data[25,28] exit:data[25,28] exit:chunk-text[18,28] enter:attention-sequence[28,30] exit:attention-sequence[28,30] exit:strong[16,30] enter:data[30,31] exit:data[30,31] exit:chunk-text[14,31] exit:paragraph[14,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:paragraph[33,46] enter:chunk-text[33,45] enter:data[33,34] exit:data[33,34] enter:emphasis[34,45] enter:attention-sequence[34,35] exit:attention-sequence[34,35] enter:chunk-text[35,44] enter:data[35,37] exit:data[35,37] enter:strong[37,42] enter:attention-sequence[37,39] exit:attention-sequence[37,39] enter:chunk-text[39,40] enter:data[39,40] exit:data[39,40] exit:chunk-text[39,40] enter:attention-sequence[40,42] exit:attention-sequence[40,42] exit:strong[37,42] enter:data[42,44] exit:data[42,44] exit:chunk-text[35,44] enter:attention-sequence[44,45] exit:attention-sequence[44,45] exit:emphasis[34,45] exit:chunk-text[33,45] exit:paragraph[33,46] enter:line-ending-blank[46,47] exit:line-ending-blank[46,47] enter:paragraph[47,62] enter:chunk-text[47,61] enter:data[47,48] exit:data[47,48] enter:strong[48,61] enter:attention-sequence[48,50] exit:attention-sequence[48,50] enter:chunk-text[50,59] enter:data[50,52] exit:data[50,52] enter:emphasis[52,55] enter:attention-sequence[52,53] exit:attention-sequence[52,53] enter:chunk-text[53,54] enter:data[53,54] exit:data[53,54] exit:chunk-text[53,54] enter:attention-sequence[54,55] exit:attention-sequence[54,55] exit:emphasis[52,55] enter:data[55,59] exit:data[55,59] exit:chunk-text[50,59] enter:attention-sequence[59,61] exit:attention-sequence[59,61] exit:strong[48,61] exit:chunk-text[47,61] exit:paragraph[47,62] enter:line-ending-blank[62,63] exit:line-ending-blank[62,63] enter:paragraph[63,72] enter:chunk-text[63,71] enter:data[63,66] exit:data[63,66] enter:emphasis[66,70] enter:attention-sequence[66,67] exit:attention-sequence[66,67] enter:chunk-text[67,69] enter:data[67,69] exit:data[67,69] exit:chunk-text[67,69] enter:attention-sequence[69,70] exit:attention-sequence[69,70] exit:emphasis[66,70] enter:data[70,71] exit:data[70,71] exit:chunk-text[63,71] exit:paragraph[63,72] enter:line-ending-blank[72,73] exit:line-ending-blank[72,73] enter:paragraph[73,82] enter:chunk-text[73,81] enter:data[73,78] exit:data[73,78] enter:emphasis[78,81] enter:attention-sequence[78,79] exit:attention-sequence[78,79] enter:chunk-text[79,80] enter:data[79,80] exit:data[79,80] exit:chunk-text[79,80] enter:attention-sequence[80,81] exit:attention-sequence[80,81] exit:emphasis[78,81] exit:chunk-text[73,81] exit:paragraph[73,82] end=82
```

## parses: tree

```
Root[0,82]
  children[0]: Paragraph[0,13]
    children[0]: Text[0,1] value="x"
    children[1]: Strong[1,12]
      children[0]: Text[3,5] value="b "
      children[1]: Emphasis[5,8]
        children: Text[6,7] value="c"
      children[2]: Text[8,10] value=" d"
  children[1]: Paragraph[14,32]
    children[0]: Text[14,16] value="这是"
    children[1]: Strong[16,30]
      children[0]: Text[18,21] value="加粗 "
      children[1]: Emphasis[21,25]
        children: Text[22,24] value="斜体"
      children[2]: Text[25,28] value=" 文本"
    children[2]: Text[30,31] value="。"
  children[2]: Paragraph[33,46]
    children[0]: Text[33,34] value="x"
    children[1]: Emphasis[34,45]
      children[0]: Text[35,37] value="a "
      children[1]: Strong[37,42]
        children: Text[39,40] value="b"
      children[2]: Text[42,44] value=" c"
  children[3]: Paragraph[47,62]
    children[0]: Text[47,48] value="x"
    children[1]: Strong[48,61]
      children[0]: Text[50,52] value="a "
      children[1]: Emphasis[52,55]
        children: Text[53,54] value="b"
      children[2]: Text[55,59] value=" c*d"
  children[4]: Paragraph[63,72]
    children[0]: Text[63,66] value=")*."
    children[1]: Emphasis[66,70]
      children: Text[67,69] value="ab"
    children[2]: Text[70,71] value="*"
  children[5]: Paragraph[73,82]
    children[0]: Text[73,78] value="x**b "
    children[1]: Emphasis[78,81]
      children: Text[79,80] value="c"
```

## prints {"mode":"beautify"}: code

```
x**b *c* d**

这是**加粗 *斜体* 文本**。

x*a **b** c*

x**a *b* c*d**

)*.*ab**

x**b *c*
```

## prints {"mode":"copy"}: code

```
x**b *c* d**

这是**加粗 *斜体* 文本**。

x*a **b** c*

x**a *b* c*d**

)*.*ab**

x**b *c*

```
