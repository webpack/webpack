## tokenizes: tokens

```
enter:paragraph[0,21] enter:chunk-text[0,20] enter:data[0,17] exit:data[0,17] enter:emphasis[17,20] enter:attention-sequence[17,18] exit:attention-sequence[17,18] enter:chunk-text[18,19] enter:data[18,19] exit:data[18,19] exit:chunk-text[18,19] enter:attention-sequence[19,20] exit:attention-sequence[19,20] exit:emphasis[17,20] exit:chunk-text[0,20] exit:paragraph[0,21] enter:line-ending-blank[21,22] exit:line-ending-blank[21,22] enter:paragraph[22,43] enter:chunk-text[22,42] enter:data[22,39] exit:data[22,39] enter:emphasis[39,42] enter:attention-sequence[39,40] exit:attention-sequence[39,40] enter:chunk-text[40,41] enter:data[40,41] exit:data[40,41] exit:chunk-text[40,41] enter:attention-sequence[41,42] exit:attention-sequence[41,42] exit:emphasis[39,42] exit:chunk-text[22,42] exit:paragraph[22,43] end=43
```

## parses: tree

```
Root[0,43]
  children[0]: Paragraph[0,21]
    children[0]: Text[0,17] value="____@example.com "
    children[1]: Emphasis[17,20] underscore
      children: Text[18,19] value="a"
  children[1]: Paragraph[22,43]
    children[0]: Text[22,39] value="___a@example.com "
    children[1]: Emphasis[39,42] underscore
      children: Text[40,41] value="b"
```

## prints {"mode":"beautify"}: code

```
____@example.com _a_

___a@example.com _b_
```

## prints {"mode":"copy"}: code

```
____@example.com _a_

___a@example.com _b_

```
