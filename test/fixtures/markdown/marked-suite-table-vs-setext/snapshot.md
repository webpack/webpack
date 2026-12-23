## tokenizes: tokens

```
enter:setext-heading[0,22] enter:chunk-text[0,10] enter:data[0,10] exit:data[0,10] exit:chunk-text[0,10] enter:setext-heading-line[11,22] exit:setext-heading-line[11,22] exit:setext-heading[0,22] enter:paragraph[22,33] enter:chunk-text[22,32] enter:data[22,32] exit:data[22,32] exit:chunk-text[22,32] exit:paragraph[22,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:setext-heading[34,48] enter:chunk-text[34,40] enter:data[34,40] exit:data[34,40] exit:chunk-text[34,40] enter:setext-heading-line[41,48] exit:setext-heading-line[41,48] exit:setext-heading[34,48] enter:paragraph[48,55] enter:chunk-text[48,54] enter:data[48,54] exit:data[48,54] exit:chunk-text[48,54] exit:paragraph[48,55] enter:line-ending-blank[55,56] exit:line-ending-blank[55,56] enter:paragraph[56,86] enter:chunk-text[56,85] enter:data[56,85] exit:data[56,85] exit:chunk-text[56,85] exit:paragraph[56,86] enter:line-ending-blank[86,87] exit:line-ending-blank[86,87] enter:paragraph[87,105] enter:chunk-text[87,104] enter:data[87,104] exit:data[87,104] exit:chunk-text[87,104] exit:paragraph[87,105] enter:line-ending-blank[105,106] exit:line-ending-blank[105,106] enter:paragraph[106,136] enter:chunk-text[106,135] enter:data[106,135] exit:data[106,135] exit:chunk-text[106,135] exit:paragraph[106,136] end=136
```

## parses: tree

```
Root[0,136]
  children[0]: Heading[0,22] value=2 setext
    children: Text[0,10] value="| setext |"
  children[1]: Paragraph[22,33]
    children: Text[22,32] value="| setext |"
  children[2]: Heading[34,48] value=2 setext
    children: Text[34,40] value="setext"
  children[3]: Paragraph[48,55]
    children: Text[48,54] value="setext"
  children[4]: Paragraph[56,86]
    children[0]: Text[56,65] value="| table |"
    children[1]: Text[65,66] value="\n"
    children[2]: Text[66,75] value=":--------"
    children[3]: Text[75,76] value="\n"
    children[4]: Text[76,85] value="| table |"
  children[5]: Paragraph[87,105]
    children[0]: Text[87,92] value="table"
    children[1]: Text[92,93] value="\n"
    children[2]: Text[93,98] value=":----"
    children[3]: Text[98,99] value="\n"
    children[4]: Text[99,104] value="table"
  children[6]: Paragraph[106,136]
    children[0]: Text[106,115] value="| table |"
    children[1]: Text[115,116] value="\n"
    children[2]: Text[116,125] value="|--------"
    children[3]: Text[125,126] value="\n"
    children[4]: Text[126,135] value="| table |"
```

## prints {"mode":"beautify"}: code

```
| setext |
---

| setext |

setext
---

setext

| table |
:--------
| table |

table
:----
table

| table |
|--------
| table |
```

## prints {"mode":"beautify","dialect":"gfm"}: code

```
| setext |
---

| setext |

setext
---

setext

| table |
| :--- |
| table |

| table |
| :--- |
| table |

| table |
| --- |
| table |
```

## prints {"mode":"copy"}: code

```
| setext |
----------
| setext |

setext
------
setext

| table |
:--------
| table |

table
:----
table

| table |
|--------
| table |

```
