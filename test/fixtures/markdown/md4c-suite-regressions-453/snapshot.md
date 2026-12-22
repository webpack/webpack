## tokenizes: tokens

```
enter:paragraph[0,14] enter:chunk-text[0,13] enter:emphasis[0,13] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,12] enter:data[1,3] exit:data[1,3] enter:emphasis[3,12] enter:attention-sequence[3,4] exit:attention-sequence[3,4] enter:chunk-text[4,11] enter:emphasis[4,9] enter:attention-sequence[4,5] exit:attention-sequence[4,5] enter:chunk-text[5,8] enter:data[5,8] exit:data[5,8] exit:chunk-text[5,8] enter:attention-sequence[8,9] exit:attention-sequence[8,9] exit:emphasis[4,9] enter:data[9,11] exit:data[9,11] exit:chunk-text[4,11] enter:attention-sequence[11,12] exit:attention-sequence[11,12] exit:emphasis[3,12] exit:chunk-text[1,12] enter:attention-sequence[12,13] exit:attention-sequence[12,13] exit:emphasis[0,13] exit:chunk-text[0,13] exit:paragraph[0,14] end=14
```

## parses: tree

```
Root[0,14]
  children: Paragraph[0,14]
    children: Emphasis[0,13]
      children[0]: Text[1,3] value="a "
      children[1]: Emphasis[3,12]
        children[0]: Emphasis[4,9]
          children: Text[5,8] value="b c"
        children[1]: Text[9,11] value=" d"
```

## prints {"mode":"beautify"}: code

```
*a **b c* d**
```

## prints {"mode":"copy"}: code

```
*a **b c* d**

```
