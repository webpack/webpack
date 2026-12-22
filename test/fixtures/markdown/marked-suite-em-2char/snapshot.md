## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:emphasis[0,5] enter:attention-sequence[0,1] exit:attention-sequence[0,1] enter:chunk-text[1,4] enter:data[1,4] exit:data[1,4] exit:chunk-text[1,4] enter:attention-sequence[4,5] exit:attention-sequence[4,5] exit:emphasis[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] enter:line-ending-blank[6,7] exit:line-ending-blank[6,7] enter:paragraph[7,13] enter:chunk-text[7,12] enter:emphasis[7,12] enter:attention-sequence[7,8] exit:attention-sequence[7,8] enter:chunk-text[8,11] enter:data[8,11] exit:data[8,11] exit:chunk-text[8,11] enter:attention-sequence[11,12] exit:attention-sequence[11,12] exit:emphasis[7,12] exit:chunk-text[7,12] exit:paragraph[7,13] enter:line-ending-blank[13,14] exit:line-ending-blank[13,14] enter:paragraph[14,19] enter:chunk-text[14,18] enter:emphasis[14,18] enter:attention-sequence[14,15] exit:attention-sequence[14,15] enter:chunk-text[15,17] enter:data[15,17] exit:data[15,17] exit:chunk-text[15,17] enter:attention-sequence[17,18] exit:attention-sequence[17,18] exit:emphasis[14,18] exit:chunk-text[14,18] exit:paragraph[14,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,25] enter:chunk-text[20,24] enter:emphasis[20,24] enter:attention-sequence[20,21] exit:attention-sequence[20,21] enter:chunk-text[21,23] enter:data[21,23] exit:data[21,23] exit:chunk-text[21,23] enter:attention-sequence[23,24] exit:attention-sequence[23,24] exit:emphasis[20,24] exit:chunk-text[20,24] exit:paragraph[20,25] enter:line-ending-blank[25,26] exit:line-ending-blank[25,26] enter:paragraph[26,30] enter:chunk-text[26,29] enter:emphasis[26,29] enter:attention-sequence[26,27] exit:attention-sequence[26,27] enter:chunk-text[27,28] enter:data[27,28] exit:data[27,28] exit:chunk-text[27,28] enter:attention-sequence[28,29] exit:attention-sequence[28,29] exit:emphasis[26,29] exit:chunk-text[26,29] exit:paragraph[26,30] enter:line-ending-blank[30,31] exit:line-ending-blank[30,31] enter:paragraph[31,35] enter:chunk-text[31,34] enter:emphasis[31,34] enter:attention-sequence[31,32] exit:attention-sequence[31,32] enter:chunk-text[32,33] enter:data[32,33] exit:data[32,33] exit:chunk-text[32,33] enter:attention-sequence[33,34] exit:attention-sequence[33,34] exit:emphasis[31,34] exit:chunk-text[31,34] exit:paragraph[31,35] enter:line-ending-blank[35,36] exit:line-ending-blank[35,36] enter:paragraph[36,39] enter:chunk-text[36,38] enter:data[36,38] exit:data[36,38] exit:chunk-text[36,38] exit:paragraph[36,39] enter:line-ending-blank[39,40] exit:line-ending-blank[39,40] enter:paragraph[40,43] enter:chunk-text[40,42] enter:data[40,42] exit:data[40,42] exit:chunk-text[40,42] exit:paragraph[40,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,51] enter:chunk-text[44,50] enter:data[44,50] exit:data[44,50] exit:chunk-text[44,50] exit:paragraph[44,51] enter:line-ending-blank[51,52] exit:line-ending-blank[51,52] enter:paragraph[52,59] enter:chunk-text[52,58] enter:data[52,58] exit:data[52,58] exit:chunk-text[52,58] exit:paragraph[52,59] enter:line-ending-blank[59,60] exit:line-ending-blank[59,60] enter:paragraph[60,67] enter:chunk-text[60,66] enter:data[60,66] exit:data[60,66] exit:chunk-text[60,66] exit:paragraph[60,67] enter:line-ending-blank[67,68] exit:line-ending-blank[67,68] enter:paragraph[68,101] enter:chunk-text[68,100] enter:data[68,77] exit:data[68,77] enter:emphasis[77,81] enter:attention-sequence[77,78] exit:attention-sequence[77,78] enter:chunk-text[78,80] enter:data[78,80] exit:data[78,80] exit:chunk-text[78,80] enter:attention-sequence[80,81] exit:attention-sequence[80,81] exit:emphasis[77,81] enter:data[81,94] exit:data[81,94] enter:emphasis[94,100] enter:attention-sequence[94,95] exit:attention-sequence[94,95] enter:chunk-text[95,99] enter:data[95,99] exit:data[95,99] exit:chunk-text[95,99] enter:attention-sequence[99,100] exit:attention-sequence[99,100] exit:emphasis[94,100] exit:chunk-text[68,100] exit:paragraph[68,101] enter:line-ending-blank[101,102] exit:line-ending-blank[101,102] enter:paragraph[102,137] enter:chunk-text[102,136] enter:data[102,110] exit:data[102,110] enter:link[110,136] enter:label-link[110,116] enter:label-marker[110,111] exit:label-marker[110,111] enter:label-text[111,115] enter:chunk-text[111,115] enter:data[111,115] exit:data[111,115] exit:chunk-text[111,115] exit:label-text[111,115] enter:label-marker[115,116] exit:label-marker[115,116] exit:label-link[110,116] enter:resource[116,136] enter:resource-destination[117,135] exit:resource-destination[117,135] exit:resource[116,136] exit:link[110,136] exit:chunk-text[102,136] exit:paragraph[102,137] end=137
```

## parses: tree

```
Root[0,137]
  children[0]: Paragraph[0,6]
    children: Emphasis[0,5] underscore
      children: Text[1,4] value="123"
  children[1]: Paragraph[7,13]
    children: Emphasis[7,12]
      children: Text[8,11] value="123"
  children[2]: Paragraph[14,19]
    children: Emphasis[14,18] underscore
      children: Text[15,17] value="12"
  children[3]: Paragraph[20,25]
    children: Emphasis[20,24]
      children: Text[21,23] value="12"
  children[4]: Paragraph[26,30]
    children: Emphasis[26,29] underscore
      children: Text[27,28] value="1"
  children[5]: Paragraph[31,35]
    children: Emphasis[31,34]
      children: Text[32,33] value="1"
  children[6]: Paragraph[36,39]
    children: Text[36,38] value="__"
  children[7]: Paragraph[40,43]
    children: Text[40,42] value="**"
  children[8]: Paragraph[44,51]
    children: Text[44,50] value="_123 _"
  children[9]: Paragraph[52,59]
    children: Text[52,58] value="*123 *"
  children[10]: Paragraph[60,67]
    children: Text[60,66] value="_ 123_"
  children[11]: Paragraph[68,101]
    children[0]: Text[68,77] value="It’s levi"
    children[1]: Emphasis[77,81]
      children: Text[78,80] value="OH"
    children[2]: Text[81,94] value="sa, not levio"
    children[3]: Emphasis[94,100]
      children: Text[95,99] value="SAH."
  children[12]: Paragraph[102,137]
    children[0]: Text[102,110] value="__ test "
    children[1]: Link[110,136] url[117,135]
      children: Text[111,115] value="test"
```

## prints {"mode":"beautify"}: code

```
_123_

*123*

_12_

*12*

_1_

*1*

__

**

_123 _

*123 *

_ 123_

It’s levi*OH*sa, not levio*SAH.*

__ test [test](https://test.com/_)
```

## prints {"mode":"copy"}: code

```
_123_

*123*

_12_

*12*

_1_

*1*

__

**

_123 _

*123 *

_ 123_

It’s levi*OH*sa, not levio*SAH.*

__ test [test](https://test.com/_)

```
