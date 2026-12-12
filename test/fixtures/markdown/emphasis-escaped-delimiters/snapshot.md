## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:emphasis[0,7] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,6] enter:data[1,2] exit:data[1,2] enter:character-escape[2,4] exit:character-escape[2,4] enter:data[4,6] exit:data[4,6] exit:chunk-text[1,6] enter:attention-sequence[6,7] exit:attention-sequence[6,7] exit:emphasis[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] enter:line-ending-blank[8,9] exit:line-ending-blank[8,9] enter:paragraph[9,22] enter:chunk-text[9,21] enter:strong[9,21] enter:attention-sequence[9,11] exit:attention-sequence[9,11] enter:chunk-text[11,19] enter:data[11,13] exit:data[11,13] enter:code-text[13,17] enter:code-text-sequence[13,14] exit:code-text-sequence[13,14] enter:code-text-data[14,16] exit:code-text-data[14,16] enter:code-text-sequence[16,17] exit:code-text-sequence[16,17] exit:code-text[13,17] enter:data[17,19] exit:data[17,19] exit:chunk-text[11,19] enter:attention-sequence[19,21] exit:attention-sequence[19,21] exit:strong[9,21] exit:chunk-text[9,21] exit:paragraph[9,22] end=22
```

## parses: tree

```
Root[0,22]
  children[0]: Paragraph[0,8]
    children: Emphasis[0,7]
      children[0]: Text[1,2] value="a"
      children[1]: Text[2,4] value="*"
      children[2]: Text[4,6] value=" b"
  children[1]: Paragraph[9,22]
    children: Strong[9,21]
      children[0]: Text[11,13] value="a "
      children[1]: InlineCode[13,17] value="**"
      children[2]: Text[17,19] value=" b"
```

## prints {"mode":"beautify"}: code

```
*a\* b*

**a `**` b**
```

## prints {"mode":"copy"}: code

```
*a\* b*

**a `**` b**

```
