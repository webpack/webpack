## tokenizes: tokens

```
enter:paragraph[0,51] enter:chunk-text[0,50] enter:strong[0,8] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,6] enter:data[2,6] exit:data[2,6] exit:chunk-text[2,6] enter:attention-sequence[6,8] exit:attention-sequence[6,8] exit:strong[0,8] enter:hard-break-escape[8,10] exit:hard-break-escape[8,10] enter:data[10,14] exit:data[10,14] enter:strong[14,22] enter:attention-sequence[14,16] exit:attention-sequence[14,16] enter:chunk-text[16,20] enter:data[16,20] exit:data[16,20] exit:chunk-text[16,20] enter:attention-sequence[20,22] exit:attention-sequence[20,22] exit:strong[14,22] enter:hard-break-escape[22,24] exit:hard-break-escape[22,24] enter:strong[24,32] enter:attention-sequence[24,26] exit:attention-sequence[24,26] enter:chunk-text[26,30] enter:data[26,30] exit:data[26,30] exit:chunk-text[26,30] enter:attention-sequence[30,32] exit:attention-sequence[30,32] exit:strong[24,32] enter:data[32,36] exit:data[32,36] enter:hard-break-escape[36,38] exit:hard-break-escape[36,38] enter:data[38,42] exit:data[38,42] enter:strong[42,50] enter:attention-sequence[42,44] exit:attention-sequence[42,44] enter:chunk-text[44,48] enter:data[44,48] exit:data[44,48] exit:chunk-text[44,48] enter:attention-sequence[48,50] exit:attention-sequence[48,50] exit:strong[42,50] exit:chunk-text[0,50] exit:paragraph[0,51] end=51
```

## parses: tree

```
Root[0,51]
  children: Paragraph[0,51]
    children[0]: Strong[0,8]
      children: Text[2,6] value="test"
    children[1]: Break[8,10]
    children[2]: Text[10,14] value="test"
    children[3]: Strong[14,22]
      children: Text[16,20] value="test"
    children[4]: Break[22,24]
    children[5]: Strong[24,32]
      children: Text[26,30] value="test"
    children[6]: Text[32,36] value="test"
    children[7]: Break[36,38]
    children[8]: Text[38,42] value="test"
    children[9]: Strong[42,50]
      children: Text[44,48] value="test"
```

## prints {"mode":"beautify"}: code

```
**test**\
test**test**\
**test**test\
test**test**
```

## prints {"mode":"copy"}: code

```
**test**\
test**test**\
**test**test\
test**test**

```
