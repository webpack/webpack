## tokenizes: tokens

```
enter:paragraph[0,18] enter:chunk-text[0,17] enter:emphasis[0,9] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,8] enter:strong[1,8] enter:attention-sequence[1,3] exit:attention-sequence[1,3] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:attention-sequence[6,8] exit:attention-sequence[6,8] exit:strong[1,8] exit:chunk-text[1,8] enter:attention-sequence[8,9] exit:attention-sequence[8,9] exit:emphasis[0,9] enter:data[9,10] exit:data[9,10] enter:strong[10,17] enter:attention-sequence[10,12] exit:attention-sequence[10,12] enter:chunk-text[12,15] enter:data[12,15] exit:data[12,15] exit:chunk-text[12,15] enter:attention-sequence[15,17] exit:attention-sequence[15,17] exit:strong[10,17] exit:chunk-text[0,17] exit:paragraph[0,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,47] enter:chunk-text[19,46] enter:emphasis[19,28] enter:attention-sequence[19,20] exit:attention-sequence[19,20] enter:chunk-text[20,27] enter:strong[20,27] enter:attention-sequence[20,22] exit:attention-sequence[20,22] enter:chunk-text[22,25] enter:data[22,25] exit:data[22,25] exit:chunk-text[22,25] enter:attention-sequence[25,27] exit:attention-sequence[25,27] exit:strong[20,27] exit:chunk-text[20,27] enter:attention-sequence[27,28] exit:attention-sequence[27,28] exit:emphasis[19,28] enter:data[28,29] exit:data[28,29] enter:strong[29,36] enter:attention-sequence[29,31] exit:attention-sequence[29,31] enter:chunk-text[31,34] enter:data[31,34] exit:data[31,34] exit:chunk-text[31,34] enter:attention-sequence[34,36] exit:attention-sequence[34,36] exit:strong[29,36] enter:data[36,37] exit:data[36,37] enter:emphasis[37,46] enter:attention-sequence[37,38] exit:attention-sequence[37,38] enter:chunk-text[38,45] enter:strong[38,45] enter:attention-sequence[38,40] exit:attention-sequence[38,40] enter:chunk-text[40,43] enter:data[40,43] exit:data[40,43] exit:chunk-text[40,43] enter:attention-sequence[43,45] exit:attention-sequence[43,45] exit:strong[38,45] exit:chunk-text[38,45] enter:attention-sequence[45,46] exit:attention-sequence[45,46] exit:emphasis[37,46] exit:chunk-text[19,46] exit:paragraph[19,47] enter:line-ending-blank[47,48] exit:line-ending-blank[47,48] enter:paragraph[48,66] enter:chunk-text[48,65] enter:emphasis[48,57] enter:attention-sequence[48,49] exit:attention-sequence[48,49] enter:chunk-text[49,56] enter:strong[49,56] enter:attention-sequence[49,51] exit:attention-sequence[49,51] enter:chunk-text[51,54] enter:data[51,54] exit:data[51,54] exit:chunk-text[51,54] enter:attention-sequence[54,56] exit:attention-sequence[54,56] exit:strong[49,56] exit:chunk-text[49,56] enter:attention-sequence[56,57] exit:attention-sequence[56,57] exit:emphasis[48,57] enter:data[57,58] exit:data[57,58] enter:strong[58,65] enter:attention-sequence[58,60] exit:attention-sequence[58,60] enter:chunk-text[60,63] enter:data[60,63] exit:data[60,63] exit:chunk-text[60,63] enter:attention-sequence[63,65] exit:attention-sequence[63,65] exit:strong[58,65] exit:chunk-text[48,65] exit:paragraph[48,66] enter:line-ending-blank[66,67] exit:line-ending-blank[66,67] enter:paragraph[67,95] enter:chunk-text[67,94] enter:emphasis[67,76] enter:attention-sequence[67,68] exit:attention-sequence[67,68] enter:chunk-text[68,75] enter:strong[68,75] enter:attention-sequence[68,70] exit:attention-sequence[68,70] enter:chunk-text[70,73] enter:data[70,73] exit:data[70,73] exit:chunk-text[70,73] enter:attention-sequence[73,75] exit:attention-sequence[73,75] exit:strong[68,75] exit:chunk-text[68,75] enter:attention-sequence[75,76] exit:attention-sequence[75,76] exit:emphasis[67,76] enter:data[76,77] exit:data[76,77] enter:strong[77,84] enter:attention-sequence[77,79] exit:attention-sequence[77,79] enter:chunk-text[79,82] enter:data[79,82] exit:data[79,82] exit:chunk-text[79,82] enter:attention-sequence[82,84] exit:attention-sequence[82,84] exit:strong[77,84] enter:data[84,85] exit:data[84,85] enter:emphasis[85,94] enter:attention-sequence[85,86] exit:attention-sequence[85,86] enter:chunk-text[86,93] enter:strong[86,93] enter:attention-sequence[86,88] exit:attention-sequence[86,88] enter:chunk-text[88,91] enter:data[88,91] exit:data[88,91] exit:chunk-text[88,91] enter:attention-sequence[91,93] exit:attention-sequence[91,93] exit:strong[86,93] exit:chunk-text[86,93] enter:attention-sequence[93,94] exit:attention-sequence[93,94] exit:emphasis[85,94] exit:chunk-text[67,94] exit:paragraph[67,95] end=95
```

## parses: tree

```
Root[0,95]
  children[0]: Paragraph[0,18]
    children[0]: Emphasis[0,9] underscore
      children: Strong[1,8]
        children: Text[3,6] value="foo"
    children[1]: Text[9,10] value=" "
    children[2]: Strong[10,17]
      children: Text[12,15] value="bar"
  children[1]: Paragraph[19,47]
    children[0]: Emphasis[19,28] underscore
      children: Strong[20,27]
        children: Text[22,25] value="foo"
    children[1]: Text[28,29] value=" "
    children[2]: Strong[29,36]
      children: Text[31,34] value="bar"
    children[3]: Text[36,37] value=" "
    children[4]: Emphasis[37,46] underscore
      children: Strong[38,45]
        children: Text[40,43] value="foo"
  children[2]: Paragraph[48,66]
    children[0]: Emphasis[48,57]
      children: Strong[49,56] underscore
        children: Text[51,54] value="foo"
    children[1]: Text[57,58] value=" "
    children[2]: Strong[58,65] underscore
      children: Text[60,63] value="bar"
  children[3]: Paragraph[67,95]
    children[0]: Emphasis[67,76]
      children: Strong[68,75] underscore
        children: Text[70,73] value="foo"
    children[1]: Text[76,77] value=" "
    children[2]: Strong[77,84] underscore
      children: Text[79,82] value="bar"
    children[3]: Text[84,85] value=" "
    children[4]: Emphasis[85,94]
      children: Strong[86,93] underscore
        children: Text[88,91] value="foo"
```

## prints {"mode":"beautify"}: code

```
_**foo**_ **bar**

_**foo**_ **bar** _**foo**_

*__foo__* __bar__

*__foo__* __bar__ *__foo__*
```

## prints {"mode":"copy"}: code

```
_**foo**_ **bar**

_**foo**_ **bar** _**foo**_

*__foo__* __bar__

*__foo__* __bar__ *__foo__*

```
