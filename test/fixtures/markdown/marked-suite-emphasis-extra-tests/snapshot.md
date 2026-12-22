## tokenizes: tokens

```
enter:paragraph[0,48] enter:chunk-text[0,47] enter:emphasis[0,6] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,5] enter:data[1,5] exit:data[1,5] exit:chunk-text[1,5] enter:attention-sequence[5,6] exit:attention-sequence[5,6] exit:emphasis[0,6] enter:data[6,8] exit:data[6,8] enter:emphasis[8,14] enter:attention-sequence[8,9] exit:attention-sequence[8,9] enter:chunk-text[9,13] enter:data[9,13] exit:data[9,13] exit:chunk-text[9,13] enter:attention-sequence[13,14] exit:attention-sequence[13,14] exit:emphasis[8,14] enter:data[14,16] exit:data[14,16] enter:emphasis[16,22] enter:attention-sequence[16,17] exit:attention-sequence[16,17] enter:chunk-text[17,21] enter:data[17,21] exit:data[17,21] exit:chunk-text[17,21] enter:attention-sequence[21,22] exit:attention-sequence[21,22] exit:emphasis[16,22] enter:data[22,24] exit:data[22,24] enter:emphasis[24,30] enter:attention-sequence[24,25] exit:attention-sequence[24,25] enter:chunk-text[25,29] enter:data[25,29] exit:data[25,29] exit:chunk-text[25,29] enter:attention-sequence[29,30] exit:attention-sequence[29,30] exit:emphasis[24,30] enter:data[30,32] exit:data[30,32] enter:emphasis[32,38] enter:attention-sequence[32,33] exit:attention-sequence[32,33] enter:chunk-text[33,37] enter:data[33,37] exit:data[33,37] exit:chunk-text[33,37] enter:attention-sequence[37,38] exit:attention-sequence[37,38] exit:emphasis[32,38] enter:data[38,40] exit:data[38,40] enter:emphasis[40,46] enter:attention-sequence[40,41] exit:attention-sequence[40,41] enter:chunk-text[41,45] enter:data[41,45] exit:data[41,45] exit:chunk-text[41,45] enter:attention-sequence[45,46] exit:attention-sequence[45,46] exit:emphasis[40,46] enter:data[46,47] exit:data[46,47] exit:chunk-text[0,47] exit:paragraph[0,48] end=48
```

## parses: tree

```
Root[0,48]
  children: Paragraph[0,48]
    children[0]: Emphasis[0,6] underscore
      children: Text[1,5] value="test"
    children[1]: Text[6,7] value="."
    children[2]: Text[7,8] value="\n"
    children[3]: Emphasis[8,14] underscore
      children: Text[9,13] value="test"
    children[4]: Text[14,15] value=":"
    children[5]: Text[15,16] value="\n"
    children[6]: Emphasis[16,22] underscore
      children: Text[17,21] value="test"
    children[7]: Text[22,23] value="!"
    children[8]: Text[23,24] value="\n"
    children[9]: Emphasis[24,30] underscore
      children: Text[25,29] value="test"
    children[10]: Text[30,31] value="?"
    children[11]: Text[31,32] value="\n"
    children[12]: Emphasis[32,38] underscore
      children: Text[33,37] value="test"
    children[13]: Text[38,39] value="-"
    children[14]: Text[39,40] value="\n"
    children[15]: Emphasis[40,46] underscore
      children: Text[41,45] value="test"
    children[16]: Text[46,47] value=","
```

## prints {"mode":"beautify"}: code

```
_test_.
_test_:
_test_!
_test_?
_test_\-
_test_,
```

## prints {"mode":"copy"}: code

```
_test_.
_test_:
_test_!
_test_?
_test_-
_test_,

```
