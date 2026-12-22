## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,30] enter:chunk-text[7,29] enter:data[7,29] exit:data[7,29] exit:chunk-text[7,29] exit:paragraph[7,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,58] enter:chunk-text[31,57] enter:data[31,57] exit:data[31,57] exit:chunk-text[31,57] exit:paragraph[31,58] enter:line-ending-blank[58,59] exit:line-ending-blank[58,59] enter:paragraph[59,67] enter:chunk-text[59,66] enter:data[59,66] exit:data[59,66] exit:chunk-text[59,66] exit:paragraph[59,67] enter:line-ending-blank[67,68] exit:line-ending-blank[67,68] enter:paragraph[68,76] enter:chunk-text[68,75] enter:data[68,75] exit:data[68,75] exit:chunk-text[68,75] exit:paragraph[68,76] enter:line-ending-blank[76,77] exit:line-ending-blank[76,77] enter:paragraph[77,154] enter:chunk-text[77,153] enter:data[77,141] exit:data[77,141] enter:strong[141,153] enter:attention-sequence[141,143] exit:attention-sequence[141,143] enter:chunk-text[143,151] enter:data[143,151] exit:data[143,151] exit:chunk-text[143,151] enter:attention-sequence[151,153] exit:attention-sequence[151,153] exit:strong[141,153] exit:chunk-text[77,153] exit:paragraph[77,154] enter:line-ending-blank[154,155] exit:line-ending-blank[154,155] enter:paragraph[155,167] enter:chunk-text[155,166] enter:data[155,159] exit:data[155,159] enter:strong[159,166] enter:attention-sequence[159,161] exit:attention-sequence[159,161] enter:chunk-text[161,164] enter:data[161,164] exit:data[161,164] exit:chunk-text[161,164] enter:attention-sequence[164,166] exit:attention-sequence[164,166] exit:strong[159,166] exit:chunk-text[155,166] exit:paragraph[155,167] end=167
```

## parses: tree

```
Root[0,167]
  children[0]: Paragraph[0,6]
    children: Text[0,5] value="~1,~2"
  children[1]: Paragraph[7,30]
    children: Text[7,29] value="Between ~1.34 and ~5.4"
  children[2]: Paragraph[31,58]
    children: Text[31,57] value="Between (~1.34) and (~5.4)"
  children[3]: Paragraph[59,67]
    children: Text[59,66] value="~ test~"
  children[4]: Paragraph[68,76]
    children: Text[68,75] value="~test ~"
  children[5]: Paragraph[77,154]
    children[0]: Text[77,141] value="The mass of the Higgs boson is ~125 GeV, while the top quark is "
    children[1]: Strong[141,153]
      children: Text[143,151] value="~173 GeV"
  children[6]: Paragraph[155,167]
    children[0]: Text[155,159] value="~~1 "
    children[1]: Strong[159,166]
      children: Text[161,164] value="~~2"
```

## prints {"mode":"beautify"}: code

```
~1,~2

Between ~1.34 and ~5.4

Between (~1.34) and (~5.4)

~ test~

~test ~

The mass of the Higgs boson is ~125 GeV, while the top quark is **~173 GeV**

~~1 **~~2**
```

## prints {"mode":"copy"}: code

```
~1,~2

Between ~1.34 and ~5.4

Between (~1.34) and (~5.4)

~ test~

~test ~

The mass of the Higgs boson is ~125 GeV, while the top quark is **~173 GeV**

~~1 **~~2**

```
