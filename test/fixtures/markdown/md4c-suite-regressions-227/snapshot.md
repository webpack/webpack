## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:emphasis[0,9] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,8] enter:emphasis[1,4] enter:attention-sequence[1,2] exit:attention-sequence[1,2] enter:chunk-text[2,3] enter:data[2,3] exit:data[2,3] exit:chunk-text[2,3] enter:attention-sequence[3,4] exit:attention-sequence[3,4] exit:emphasis[1,4] enter:data[4,5] exit:data[4,5] enter:emphasis[5,8] enter:attention-sequence[5,6] exit:attention-sequence[5,6] enter:chunk-text[6,7] enter:data[6,7] exit:data[6,7] exit:chunk-text[6,7] enter:attention-sequence[7,8] exit:attention-sequence[7,8] exit:emphasis[5,8] exit:chunk-text[1,8] enter:attention-sequence[8,9] exit:attention-sequence[8,9] exit:emphasis[0,9] enter:data[9,10] exit:data[9,10] exit:chunk-text[0,10] exit:paragraph[0,11] end=11
```

## parses: tree

```
Root[0,11]
  children: Paragraph[0,11]
    children[0]: Emphasis[0,9] underscore
      children[0]: Emphasis[1,4] underscore
        children: Text[2,3] value="x"
      children[1]: Text[4,5] value=" "
      children[2]: Emphasis[5,8] underscore
        children: Text[6,7] value="x"
    children[1]: Text[9,10] value="_"
```

## prints {"mode":"beautify"}: code

```
__x_ _x___
```

## prints {"mode":"copy"}: code

```
__x_ _x___

```
