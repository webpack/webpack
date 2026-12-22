## tokenizes: tokens

```
enter:paragraph[0,23] enter:chunk-text[0,22] enter:strong[0,22] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,20] enter:data[2,3] exit:data[2,3] enter:emphasis[3,7] enter:attention-sequence[3,4] exit:attention-sequence[3,4] enter:chunk-text[4,6] enter:data[4,6] exit:data[4,6] exit:chunk-text[4,6] enter:attention-sequence[6,7] exit:attention-sequence[6,7] exit:emphasis[3,7] enter:emphasis[7,15] enter:attention-sequence[7,8] exit:attention-sequence[7,8] enter:chunk-text[8,14] enter:strong[8,14] enter:attention-sequence[8,10] exit:attention-sequence[8,10] enter:chunk-text[10,12] enter:data[10,12] exit:data[10,12] exit:chunk-text[10,12] enter:attention-sequence[12,14] exit:attention-sequence[12,14] exit:strong[8,14] exit:chunk-text[8,14] enter:attention-sequence[14,15] exit:attention-sequence[14,15] exit:emphasis[7,15] enter:emphasis[15,19] enter:attention-sequence[15,16] exit:attention-sequence[15,16] enter:chunk-text[16,18] enter:data[16,18] exit:data[16,18] exit:chunk-text[16,18] enter:attention-sequence[18,19] exit:attention-sequence[18,19] exit:emphasis[15,19] enter:data[19,20] exit:data[19,20] exit:chunk-text[2,20] enter:attention-sequence[20,22] exit:attention-sequence[20,22] exit:strong[0,22] exit:chunk-text[0,22] exit:paragraph[0,23] end=23
```

## parses: tree

```
Root[0,23]
  children: Paragraph[0,23]
    children: Strong[0,22]
      children[0]: Text[2,3] value="E"
      children[1]: Emphasis[3,7]
        children: Text[4,6] value="mp"
      children[2]: Emphasis[7,15]
        children: Strong[8,14]
          children: Text[10,12] value="ha"
      children[3]: Emphasis[15,19]
        children: Text[16,18] value="si"
      children[4]: Text[19,20] value="s"
```

## prints {"mode":"beautify"}: code

```
**E*mp****ha****si*s**
```

## prints {"mode":"copy"}: code

```
**E*mp****ha****si*s**

```
