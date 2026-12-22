## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:emphasis[0,3] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] enter:attention-sequence[2,3] exit:attention-sequence[2,3] exit:emphasis[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] enter:line-ending-blank[4,5] exit:line-ending-blank[4,5] enter:paragraph[5,14] enter:chunk-text[5,13] enter:emphasis[5,13] enter:attention-sequence[5,6] exit:attention-sequence[5,6] enter:chunk-text[6,12] enter:data[6,12] exit:data[6,12] exit:chunk-text[6,12] enter:attention-sequence[12,13] exit:attention-sequence[12,13] exit:emphasis[5,13] exit:chunk-text[5,13] exit:paragraph[5,14] enter:line-ending-blank[14,15] exit:line-ending-blank[14,15] enter:paragraph[15,23] enter:chunk-text[15,22] enter:emphasis[15,22] enter:attention-sequence[15,16] exit:attention-sequence[15,16] enter:chunk-text[16,21] enter:data[16,21] exit:data[16,21] exit:chunk-text[16,21] enter:attention-sequence[21,22] exit:attention-sequence[21,22] exit:emphasis[15,22] exit:chunk-text[15,22] exit:paragraph[15,23] end=23
```

## parses: tree

```
Root[0,23]
  children[0]: Paragraph[0,4]
    children: Emphasis[0,3]
      children: Text[1,2] value="&"
  children[1]: Paragraph[5,14]
    children: Emphasis[5,13]
      children: Text[6,12] value=" "
  children[2]: Paragraph[15,23]
    children: Emphasis[15,22]
      children: Text[16,21] value="&"
```

## prints {"mode":"beautify"}: code

```
*&*

*&#x20;*

*&amp;*
```

## prints {"mode":"copy"}: code

```
*&*

*&#x20;*

*&amp;*

```
