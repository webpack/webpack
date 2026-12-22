## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:strong[0,10] enter:attention-sequence[0,2] exit:attention-sequence[0,2] enter:chunk-text[2,8] enter:data[2,8] exit:data[2,8] exit:chunk-text[2,8] enter:attention-sequence[8,10] exit:attention-sequence[8,10] exit:strong[0,10] enter:data[10,12] exit:data[10,12] exit:chunk-text[0,12] exit:paragraph[0,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,27] enter:chunk-text[14,26] enter:data[14,16] exit:data[14,16] enter:strong[16,26] enter:attention-sequence[16,18] exit:attention-sequence[16,18] enter:chunk-text[18,24] enter:data[18,24] exit:data[18,24] exit:chunk-text[18,24] enter:attention-sequence[24,26] exit:attention-sequence[24,26] exit:strong[16,26] exit:chunk-text[14,26] exit:paragraph[14,27] end=27
```

## parses: tree

```
Root[0,27]
  children[0]: Paragraph[0,13]
    children[0]: Strong[0,10]
      children: Text[2,8] value="~~test"
    children[1]: Text[10,12] value="~~"
  children[1]: Paragraph[14,27]
    children[0]: Text[14,16] value="~~"
    children[1]: Strong[16,26]
      children: Text[18,24] value="test~~"
```

## prints {"mode":"beautify"}: code

```
**~~test**~~

~~**test~~**
```

## prints {"mode":"copy"}: code

```
**~~test**~~

~~**test~~**

```
