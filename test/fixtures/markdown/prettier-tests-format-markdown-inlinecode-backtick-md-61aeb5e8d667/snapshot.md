## tokenizes: tokens

```
enter:paragraph[0,12] enter:chunk-text[0,11] enter:code-text[0,11] enter:code-text-sequence[0,2] exit:code-text-sequence[0,2] enter:code-text-data[2,9] exit:code-text-data[2,9] enter:code-text-sequence[9,11] exit:code-text-sequence[9,11] exit:code-text[0,11] exit:chunk-text[0,11] exit:paragraph[0,12] enter:line-ending-blank[12,13] exit:line-ending-blank[12,13] enter:paragraph[13,23] enter:chunk-text[13,22] enter:code-text[13,22] enter:code-text-sequence[13,15] exit:code-text-sequence[13,15] enter:code-text-data[15,20] exit:code-text-data[15,20] enter:code-text-sequence[20,22] exit:code-text-sequence[20,22] exit:code-text[13,22] exit:chunk-text[13,22] exit:paragraph[13,23] enter:line-ending-blank[23,24] exit:line-ending-blank[23,24] enter:paragraph[24,33] enter:chunk-text[24,32] enter:code-text[24,32] enter:code-text-sequence[24,26] exit:code-text-sequence[24,26] enter:code-text-data[26,30] exit:code-text-data[26,30] enter:code-text-sequence[30,32] exit:code-text-sequence[30,32] exit:code-text[24,32] exit:chunk-text[24,32] exit:paragraph[24,33] enter:line-ending-blank[33,34] exit:line-ending-blank[33,34] enter:paragraph[34,43] enter:chunk-text[34,42] enter:code-text[34,42] enter:code-text-sequence[34,36] exit:code-text-sequence[34,36] enter:code-text-data[36,40] exit:code-text-data[36,40] enter:code-text-sequence[40,42] exit:code-text-sequence[40,42] exit:code-text[34,42] exit:chunk-text[34,42] exit:paragraph[34,43] enter:line-ending-blank[43,44] exit:line-ending-blank[43,44] enter:paragraph[44,60] enter:chunk-text[44,59] enter:code-text[44,59] enter:code-text-sequence[44,46] exit:code-text-sequence[44,46] enter:code-text-data[46,57] exit:code-text-data[46,57] enter:code-text-sequence[57,59] exit:code-text-sequence[57,59] exit:code-text[44,59] exit:chunk-text[44,59] exit:paragraph[44,60] enter:line-ending-blank[60,61] exit:line-ending-blank[60,61] enter:paragraph[61,82] enter:chunk-text[61,81] enter:code-text[61,81] enter:code-text-sequence[61,64] exit:code-text-sequence[61,64] enter:code-text-data[64,78] exit:code-text-data[64,78] enter:code-text-sequence[78,81] exit:code-text-sequence[78,81] exit:code-text[61,81] exit:chunk-text[61,81] exit:paragraph[61,82] enter:line-ending-blank[82,83] exit:line-ending-blank[82,83] enter:paragraph[83,105] enter:chunk-text[83,104] enter:code-text[83,104] enter:code-text-sequence[83,85] exit:code-text-sequence[83,85] enter:code-text-data[85,102] exit:code-text-data[85,102] enter:code-text-sequence[102,104] exit:code-text-sequence[102,104] exit:code-text[83,104] exit:chunk-text[83,104] exit:paragraph[83,105] enter:line-ending-blank[105,106] exit:line-ending-blank[105,106] enter:paragraph[106,119] enter:chunk-text[106,118] enter:code-text[106,118] enter:code-text-sequence[106,108] exit:code-text-sequence[106,108] enter:code-text-data[108,116] exit:code-text-data[108,116] enter:code-text-sequence[116,118] exit:code-text-sequence[116,118] exit:code-text[106,118] exit:chunk-text[106,118] exit:paragraph[106,119] end=119
```

## parses: tree

````
Root[0,119]
  children[0]: Paragraph[0,12]
    children: InlineCode[0,11] value="`123`"
  children[1]: Paragraph[13,23]
    children: InlineCode[13,22] value="12`34"
  children[2]: Paragraph[24,33]
    children: InlineCode[24,32] value=" `12"
  children[3]: Paragraph[34,43]
    children: InlineCode[34,42] value="34` "
  children[4]: Paragraph[44,60]
    children: InlineCode[44,59] value="```123```"
  children[5]: Paragraph[61,82]
    children: InlineCode[61,81] value="3 ``22`` `1`"
  children[6]: Paragraph[83,105]
    children: InlineCode[83,104] value="2 ```123``` `1`"
  children[7]: Paragraph[106,119]
    children: InlineCode[106,118] value=" CODE`"
````

## prints {"mode":"beautify"}: code

`````
`` `123` ``

``12`34``

``  `12 ``

`` 34`  ``

```` ```123``` ````

``` 3 ``22`` `1` ```

```` 2 ```123``` `1` ````

``  CODE` ``
`````

## prints {"mode":"copy"}: code

````
`` `123` ``

``12`34``

`` `12``

``34` ``

`` ```123``` ``

``` 3 ``22`` `1` ```

`` 2 ```123``` `1` ``

``  CODE` ``

````
