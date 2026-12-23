## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] enter:line-ending-blank[17,18] exit:line-ending-blank[17,18] enter:paragraph[18,36] enter:chunk-text[18,35] enter:data[18,35] exit:data[18,35] exit:chunk-text[18,35] exit:paragraph[18,36] enter:line-ending-blank[36,37] exit:line-ending-blank[36,37] enter:paragraph[37,55] enter:chunk-text[37,54] enter:data[37,54] exit:data[37,54] exit:chunk-text[37,54] exit:paragraph[37,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:paragraph[56,78] enter:chunk-text[56,77] enter:data[56,77] exit:data[56,77] exit:chunk-text[56,77] exit:paragraph[56,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:paragraph[79,97] enter:chunk-text[79,96] enter:emphasis[79,96] enter:attention-sequence[79,80] exit:attention-sequence[79,80] enter:chunk-text[80,95] enter:data[80,95] exit:data[80,95] exit:chunk-text[80,95] enter:attention-sequence[95,96] exit:attention-sequence[95,96] exit:emphasis[79,96] exit:chunk-text[79,96] exit:paragraph[79,97] enter:line-ending-blank[97,98] exit:line-ending-blank[97,98] enter:paragraph[98,116] enter:chunk-text[98,115] enter:data[98,115] exit:data[98,115] exit:chunk-text[98,115] exit:paragraph[98,116] enter:line-ending-blank[116,117] exit:line-ending-blank[116,117] enter:paragraph[117,135] enter:chunk-text[117,134] enter:emphasis[117,134] enter:attention-sequence[117,118] exit:attention-sequence[117,118] enter:chunk-text[118,133] enter:data[118,133] exit:data[118,133] exit:chunk-text[118,133] enter:attention-sequence[133,134] exit:attention-sequence[133,134] exit:emphasis[117,134] exit:chunk-text[117,134] exit:paragraph[117,135] end=135
```

## parses: tree

```
Root[0,135]
  children[0]: Paragraph[0,17]
    children: Text[0,16] value="xwww.example.com"
  children[1]: Paragraph[18,36]
    children: Text[18,35] value="a.www.example.com"
  children[2]: Paragraph[37,55]
    children: Text[37,54] value="<www.example.com>"
  children[3]: Paragraph[56,78]
    children: Text[56,77] value="visit www.example.com"
  children[4]: Paragraph[79,97]
    children: Emphasis[79,96]
      children: Text[80,95] value="www.example.com"
  children[5]: Paragraph[98,116]
    children: Text[98,115] value="(www.example.com)"
  children[6]: Paragraph[117,135]
    children: Emphasis[117,134] underscore
      children: Text[118,133] value="www.example.com"
```

## prints {"mode":"beautify"}: code

```
xwww.example.com

a.www.example.com

<www.example.com>

visit www.example.com

*www.example.com*

(www.example.com)

_www.example.com_
```

## prints {"mode":"copy"}: code

```
xwww.example.com

a.www.example.com

<www.example.com>

visit www.example.com

*www.example.com*

(www.example.com)

_www.example.com_

```
