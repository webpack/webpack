## tokenizes: tokens

```
enter:paragraph[0,24] enter:chunk-text[0,23] enter:emphasis[0,9] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,8] enter:strong[1,8] enter:attention-sequence[1,3] exit:attention-sequence[1,3] enter:chunk-text[3,6] enter:data[3,6] exit:data[3,6] exit:chunk-text[3,6] enter:attention-sequence[6,8] exit:attention-sequence[6,8] exit:strong[1,8] exit:chunk-text[1,8] enter:attention-sequence[8,9] exit:attention-sequence[8,9] exit:emphasis[0,9] enter:data[9,14] exit:data[9,14] enter:emphasis[14,23] enter:attention-sequence[14,15] exit:attention-sequence[14,15] enter:chunk-text[15,22] enter:strong[15,22] enter:attention-sequence[15,17] exit:attention-sequence[15,17] enter:chunk-text[17,20] enter:data[17,20] exit:data[17,20] exit:chunk-text[17,20] enter:attention-sequence[20,22] exit:attention-sequence[20,22] exit:strong[15,22] exit:chunk-text[15,22] enter:attention-sequence[22,23] exit:attention-sequence[22,23] exit:emphasis[14,23] exit:chunk-text[0,23] exit:paragraph[0,24] end=24
```

## parses: tree

```
Root[0,24]
  children: Paragraph[0,24]
    children[0]: Emphasis[0,9]
      children: Strong[1,8]
        children: Text[3,6] value="foo"
    children[1]: Text[9,14] value=" and "
    children[2]: Emphasis[14,23] underscore
      children: Strong[15,22] underscore
        children: Text[17,20] value="bar"
```

## prints {"mode":"beautify"}: code

```
***foo*** and ___bar___
```

## prints {"mode":"copy"}: code

```
***foo*** and ___bar___

```
