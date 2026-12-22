## tokenizes: tokens

```
enter:paragraph[0,11] enter:chunk-text[0,10] enter:strong[0,9] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,7] enter:data[2,7] exit:data[2,7] exit:chunk-text[2,7] enter:attention-sequence[7,9] exit:attention-sequence[7,9] exit:strong[0,9] enter:data[9,10] exit:data[9,10] exit:chunk-text[0,10] exit:paragraph[0,11] enter:line-ending-blank[11,12] exit:line-ending-blank[11,12] enter:paragraph[12,26] enter:chunk-text[12,25] enter:strong[12,22] enter:attention-sequence[12,14] exit:attention-sequence[12,14] enter:chunk-text[14,20] enter:data[14,20] exit:data[14,20] exit:chunk-text[14,20] enter:attention-sequence[20,22] exit:attention-sequence[20,22] exit:strong[12,22] enter:data[22,25] exit:data[22,25] exit:chunk-text[12,25] exit:paragraph[12,26] enter:line-ending-blank[26,27] exit:line-ending-blank[26,27] enter:paragraph[27,40] enter:chunk-text[27,39] enter:emphasis[27,38] enter:attention-sequence[27,28] exit:attention-sequence[27,28] enter:chunk-text[28,37] enter:data[28,37] exit:data[28,37] exit:chunk-text[28,37] enter:attention-sequence[37,38] exit:attention-sequence[37,38] exit:emphasis[27,38] enter:data[38,39] exit:data[38,39] exit:chunk-text[27,39] exit:paragraph[27,40] enter:line-ending-blank[40,41] exit:line-ending-blank[40,41] enter:paragraph[41,58] enter:chunk-text[41,57] enter:strong[41,53] enter:attention-sequence[41,43] exit:attention-sequence[41,43] enter:chunk-text[43,51] enter:data[43,51] exit:data[43,51] exit:chunk-text[43,51] enter:attention-sequence[51,53] exit:attention-sequence[51,53] exit:strong[41,53] enter:data[53,57] exit:data[53,57] exit:chunk-text[41,57] exit:paragraph[41,58] end=58
```

## parses: tree

```
Root[0,58]
  children[0]: Paragraph[0,11]
    children[0]: Strong[0,9]
      children: Text[2,7] value="Note:"
    children[1]: Text[9,10] value="~"
  children[1]: Paragraph[12,26]
    children[0]: Strong[12,22]
      children: Text[14,20] value="Price:"
    children[1]: Text[22,25] value="~$5"
  children[2]: Paragraph[27,40]
    children[0]: Emphasis[27,38]
      children: Text[28,37] value="(approx.)"
    children[1]: Text[38,39] value="~"
  children[3]: Paragraph[41,58]
    children[0]: Strong[41,53]
      children: Text[43,51] value="\"quoted\""
    children[1]: Text[53,57] value="~ ok"
```

## prints {"mode":"beautify"}: code

```
**Note:**~

**Price:**~$5

*(approx.)*~

**"quoted"**~ ok
```

## prints {"mode":"copy"}: code

```
**Note:**~

**Price:**~$5

*(approx.)*~

**"quoted"**~ ok

```
