## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,1] exit:data[0,1] enter:character-escape[1,3] exit:character-escape[1,3] enter:data[3,4] exit:data[3,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:paragraph[6,12] enter:chunk-text[6,11] enter:data[6,7] exit:data[6,7] enter:character-escape[7,9] exit:character-escape[7,9] enter:character-escape[9,11] exit:character-escape[9,11] exit:chunk-text[6,11] exit:paragraph[6,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,18] enter:chunk-text[13,17] enter:data[13,14] exit:data[13,14] enter:character-escape[14,16] exit:character-escape[14,16] enter:data[16,17] exit:data[16,17] exit:chunk-text[13,17] exit:paragraph[13,18] enter:line-ending-blank[18,19] exit:line-ending-blank[18,19] enter:paragraph[19,25] enter:chunk-text[19,24] enter:data[19,20] exit:data[19,20] enter:character-escape[20,22] exit:character-escape[20,22] enter:data[22,24] exit:data[22,24] exit:chunk-text[19,24] exit:paragraph[19,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,32] enter:chunk-text[26,31] enter:data[26,27] exit:data[26,27] enter:character-escape[27,29] exit:character-escape[27,29] enter:data[29,31] exit:data[29,31] exit:chunk-text[26,31] exit:paragraph[26,32] enter:line-ending-blank[32,33] exit:line-ending-blank[32,33] enter:paragraph[33,39] enter:chunk-text[33,38] enter:data[33,35] exit:data[33,35] enter:character-escape[35,37] exit:character-escape[35,37] enter:data[37,38] exit:data[37,38] exit:chunk-text[33,38] exit:paragraph[33,39] end=39
```

## parses: tree

```
Root[0,39]
  children[0]: Paragraph[0,5]
    children[0]: Text[0,1] value="~"
    children[1]: Text[1,3] value="\\"
    children[2]: Text[3,4] value="~"
  children[1]: Paragraph[6,12]
    children[0]: Text[6,7] value="~"
    children[1]: Text[7,9] value="\\"
    children[2]: Text[9,11] value="~"
  children[2]: Paragraph[13,18]
    children[0]: Text[13,14] value="~"
    children[1]: Text[14,16] value="~"
    children[2]: Text[16,17] value="~"
  children[3]: Paragraph[19,25]
    children[0]: Text[19,20] value="~"
    children[1]: Text[20,22] value="\\"
    children[2]: Text[22,24] value="~~"
  children[4]: Paragraph[26,32]
    children[0]: Text[26,27] value="~"
    children[1]: Text[27,29] value="~"
    children[2]: Text[29,31] value=" ~"
  children[5]: Paragraph[33,39]
    children[0]: Text[33,35] value="~ "
    children[1]: Text[35,37] value="~"
    children[2]: Text[37,38] value="~"
```

## prints {"mode":"beautify"}: code

```
~\\~

~\\\~

~\~~

~\\~~

~\~ ~

~ \~~
```

## prints {"mode":"copy"}: code

```
~\\~

~\\\~

~\~~

~\\~~

~\~ ~

~ \~~

```
