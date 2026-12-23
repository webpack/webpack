## tokenizes: tokens

```
enter:paragraph[0,19] enter:chunk-text[0,18] enter:data[0,18] exit:data[0,18] exit:chunk-text[0,18] exit:paragraph[0,19] enter:line-ending-blank[19,20] exit:line-ending-blank[19,20] enter:paragraph[20,27] enter:chunk-text[20,26] enter:data[20,26] exit:data[20,26] exit:chunk-text[20,26] exit:paragraph[20,27] enter:line-ending-blank[27,28] exit:line-ending-blank[27,28] enter:paragraph[28,34] enter:chunk-text[28,33] enter:data[28,33] exit:data[28,33] exit:chunk-text[28,33] exit:paragraph[28,34] enter:line-ending-blank[34,35] exit:line-ending-blank[34,35] enter:paragraph[35,54] enter:chunk-text[35,53] enter:data[35,53] exit:data[35,53] exit:chunk-text[35,53] exit:paragraph[35,54] enter:line-ending-blank[54,55] exit:line-ending-blank[54,55] enter:paragraph[55,62] enter:chunk-text[55,61] enter:data[55,61] exit:data[55,61] exit:chunk-text[55,61] exit:paragraph[55,62] enter:line-ending-blank[62,63] exit:line-ending-blank[62,63] enter:paragraph[63,69] enter:chunk-text[63,68] enter:data[63,68] exit:data[63,68] exit:chunk-text[63,68] exit:paragraph[63,69] enter:line-ending-blank[69,70] exit:line-ending-blank[69,70] enter:paragraph[70,89] enter:chunk-text[70,88] enter:data[70,88] exit:data[70,88] exit:chunk-text[70,88] exit:paragraph[70,89] enter:line-ending-blank[89,92] exit:line-ending-blank[89,92] enter:paragraph[92,99] enter:chunk-text[92,98] enter:data[92,98] exit:data[92,98] exit:chunk-text[92,98] exit:paragraph[92,99] enter:line-ending-blank[99,100] exit:line-ending-blank[99,100] enter:paragraph[100,106] enter:chunk-text[100,105] enter:data[100,105] exit:data[100,105] exit:chunk-text[100,105] exit:paragraph[100,106] enter:line-ending-blank[106,107] exit:line-ending-blank[106,107] enter:paragraph[107,127] enter:chunk-text[107,126] enter:data[107,126] exit:data[107,126] exit:chunk-text[107,126] exit:paragraph[107,127] enter:line-ending-blank[127,128] exit:line-ending-blank[127,128] enter:paragraph[128,135] enter:chunk-text[128,134] enter:data[128,134] exit:data[128,134] exit:chunk-text[128,134] exit:paragraph[128,135] enter:line-ending-blank[135,136] exit:line-ending-blank[135,136] enter:paragraph[136,142] enter:chunk-text[136,141] enter:data[136,141] exit:data[136,141] exit:chunk-text[136,141] exit:paragraph[136,142] enter:line-ending-blank[142,143] exit:line-ending-blank[142,143] enter:paragraph[143,163] enter:chunk-text[143,162] enter:data[143,162] exit:data[143,162] exit:chunk-text[143,162] exit:paragraph[143,163] enter:line-ending-blank[163,164] exit:line-ending-blank[163,164] enter:paragraph[164,171] enter:chunk-text[164,170] enter:data[164,170] exit:data[164,170] exit:chunk-text[164,170] exit:paragraph[164,171] enter:line-ending-blank[171,172] exit:line-ending-blank[171,172] enter:paragraph[172,179] enter:chunk-text[172,178] enter:data[172,178] exit:data[172,178] exit:chunk-text[172,178] exit:paragraph[172,179] enter:line-ending-blank[179,180] exit:line-ending-blank[179,180] enter:paragraph[180,209] enter:chunk-text[180,208] enter:data[180,200] exit:data[180,200] enter:hard-break-escape[200,202] exit:hard-break-escape[200,202] enter:data[202,208] exit:data[202,208] exit:chunk-text[180,208] exit:paragraph[180,209] enter:line-ending-blank[209,210] exit:line-ending-blank[209,210] enter:paragraph[210,218] enter:chunk-text[210,217] enter:data[210,217] exit:data[210,217] exit:chunk-text[210,217] exit:paragraph[210,218] end=218
```

## parses: tree

```
Root[0,218]
  children[0]: Paragraph[0,19]
    children: Text[0,18] value="[foo]: /url \"line1"
  children[1]: Paragraph[20,27]
    children: Text[20,26] value="line2\""
  children[2]: Paragraph[28,34]
    children: Text[28,33] value="[foo]"
  children[3]: Paragraph[35,54]
    children: Text[35,53] value="[bar]: /url (line1"
  children[4]: Paragraph[55,62]
    children: Text[55,61] value="line2)"
  children[5]: Paragraph[63,69]
    children: Text[63,68] value="[bar]"
  children[6]: Paragraph[70,89]
    children: Text[70,88] value="[baz]: /url 'line1"
  children[7]: Paragraph[92,99]
    children: Text[92,98] value="line2'"
  children[8]: Paragraph[100,106]
    children: Text[100,105] value="[baz]"
  children[9]: Paragraph[107,127]
    children: Text[107,126] value="[qux]: /url \"line1\\"
  children[10]: Paragraph[128,135]
    children: Text[128,134] value="line2\""
  children[11]: Paragraph[136,142]
    children: Text[136,141] value="[qux]"
  children[12]: Definition[143,156] name="next" value="next" url[151,155]
  children[13]: Paragraph[156,163]
    children: Text[156,162] value="\"line1"
  children[14]: Paragraph[164,171]
    children: Text[164,170] value="line2\""
  children[15]: Paragraph[172,179]
    children: LinkReference[172,178] name="next" value="next"
      children: Text[173,177] value="next"
  children[16]: Definition[180,209] name="valid" value="valid" url[189,193] title[195,207]
  children[17]: Paragraph[210,218]
    children: LinkReference[210,217] name="valid" value="valid"
      children: Text[211,216] value="valid"
```

## prints {"mode":"beautify"}: code

```
[foo]: /url "line1

line2"

[foo]

[bar]: /url (line1

line2)

[bar]

[baz]: /url 'line1

line2'

[baz]

[qux]: /url "line1\

line2"

[qux]

[next]: /url

"line1

line2"

[next]

[valid]: /url "line1\\&#10;line2"

[valid]
```

## prints {"mode":"copy"}: code

```
[foo]: /url "line1

line2"

[foo]

[bar]: /url (line1

line2)

[bar]

[baz]: /url 'line1
  
line2'

[baz]

[qux]: /url "line1\

line2"

[qux]

[next]: /url
"line1

line2"

[next]

[valid]: /url "line1\
line2"

[valid]

```
