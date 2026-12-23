## tokenizes: tokens

```
enter:paragraph[0,21] enter:chunk-text[0,20] enter:emphasis[0,20] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,19] enter:data[1,6] exit:data[1,6] enter:strong[6,14] enter:attention-sequence[6,8] exit:attention-sequence[6,8] enter:chunk-text[8,12] enter:data[8,12] exit:data[8,12] exit:chunk-text[8,12] enter:attention-sequence[12,14] exit:attention-sequence[12,14] exit:strong[6,14] enter:data[14,19] exit:data[14,19] exit:chunk-text[1,19] enter:attention-sequence[19,20] exit:attention-sequence[19,20] exit:emphasis[0,20] exit:chunk-text[0,20] exit:paragraph[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,43] enter:chunk-text[22,42] enter:emphasis[22,42] enter:attention-sequence[22,23] exit:attention-sequence[22,23] enter:chunk-text[23,41] enter:data[23,28] exit:data[23,28] enter:strong[28,36] enter:attention-sequence[28,30] exit:attention-sequence[28,30] enter:chunk-text[30,34] enter:data[30,34] exit:data[30,34] exit:chunk-text[30,34] enter:attention-sequence[34,36] exit:attention-sequence[34,36] exit:strong[28,36] enter:data[36,41] exit:data[36,41] exit:chunk-text[23,41] enter:attention-sequence[41,42] exit:attention-sequence[41,42] exit:emphasis[22,42] exit:chunk-text[22,42] exit:paragraph[22,43] end=43
```

## parses: tree

```
Root[0,43]
  children[0]: Paragraph[0,21]
    children: Emphasis[0,20]
      children[0]: Text[1,6] value="test "
      children[1]: Strong[6,14]
        children: Text[8,12] value="test"
      children[2]: Text[14,19] value=" test"
  children[1]: Paragraph[22,43]
    children: Emphasis[22,42] underscore
      children[0]: Text[23,28] value="test "
      children[1]: Strong[28,36] underscore
        children: Text[30,34] value="test"
      children[2]: Text[36,41] value=" test"
```

## prints {"mode":"beautify"}: code

```
*test **test** test*

_test __test__ test_
```

## prints {"mode":"copy"}: code

```
*test **test** test*

_test __test__ test_

```
