## tokenizes: tokens

```
enter:paragraph[0,128] enter:chunk-text[0,127] enter:link[0,30] enter:label-link[0,3] enter:label-marker[0,1] exit:label-marker[0,1] enter:label-text[1,2] enter:chunk-text[1,2] enter:data[1,2] exit:data[1,2] exit:chunk-text[1,2] exit:label-text[1,2] enter:label-marker[2,3] exit:label-marker[2,3] exit:label-link[0,3] enter:resource[3,30] enter:resource-destination[4,29] exit:resource-destination[4,29] exit:resource[3,30] exit:link[0,30] enter:data[30,31] exit:data[30,31] enter:data[31,35] exit:data[31,35] enter:autolink[35,56] enter:autolink-protocol[36,55] exit:autolink-protocol[36,55] exit:autolink[35,56] enter:data[56,64] exit:data[56,64] enter:link[64,94] enter:label-link[64,67] enter:label-marker[64,65] exit:label-marker[64,65] enter:label-text[65,66] enter:chunk-text[65,66] enter:data[65,66] exit:data[65,66] exit:chunk-text[65,66] exit:label-text[65,66] enter:label-marker[66,67] exit:label-marker[66,67] exit:label-link[64,67] enter:resource[67,94] enter:resource-destination[68,93] exit:resource-destination[68,93] exit:resource[67,94] exit:link[64,94] enter:data[94,95] exit:data[94,95] enter:data[95,99] exit:data[95,99] enter:autolink[99,120] enter:autolink-protocol[100,119] exit:autolink-protocol[100,119] exit:autolink[99,120] enter:data[120,127] exit:data[120,127] exit:chunk-text[0,127] exit:paragraph[0,128] enter:line-ending-blank[128,129] exit:line-ending-blank[128,129] enter:paragraph[129,261] enter:chunk-text[129,260] enter:link[129,160] enter:label-link[129,132] enter:label-marker[129,130] exit:label-marker[129,130] enter:label-text[130,131] enter:chunk-text[130,131] enter:data[130,131] exit:data[130,131] exit:chunk-text[130,131] exit:label-text[130,131] enter:label-marker[131,132] exit:label-marker[131,132] exit:label-link[129,132] enter:resource[132,160] enter:resource-destination[133,152] exit:resource-destination[133,152] enter:resource-title[154,158] exit:resource-title[154,158] exit:resource[132,160] exit:link[129,160] enter:data[160,161] exit:data[160,161] enter:link[161,194] enter:label-link[161,164] enter:label-marker[161,162] exit:label-marker[161,162] enter:label-text[162,163] enter:chunk-text[162,163] enter:data[162,163] exit:data[162,163] exit:chunk-text[162,163] exit:label-text[162,163] enter:label-marker[163,164] exit:label-marker[163,164] exit:label-link[161,164] enter:resource[164,194] enter:resource-destination[166,185] exit:resource-destination[166,185] enter:resource-title[188,192] exit:resource-title[188,192] exit:resource[164,194] exit:link[161,194] enter:data[194,195] exit:data[194,195] enter:link[195,226] enter:label-link[195,198] enter:label-marker[195,196] exit:label-marker[195,196] enter:label-text[196,197] enter:chunk-text[196,197] enter:data[196,197] exit:data[196,197] exit:chunk-text[196,197] exit:label-text[196,197] enter:label-marker[197,198] exit:label-marker[197,198] exit:label-link[195,198] enter:resource[198,226] enter:resource-destination[199,218] exit:resource-destination[199,218] enter:resource-title[220,224] exit:resource-title[220,224] exit:resource[198,226] exit:link[195,226] enter:data[226,227] exit:data[226,227] enter:link[227,260] enter:label-link[227,230] enter:label-marker[227,228] exit:label-marker[227,228] enter:label-text[228,229] enter:chunk-text[228,229] enter:data[228,229] exit:data[228,229] exit:chunk-text[228,229] exit:label-text[228,229] enter:label-marker[229,230] exit:label-marker[229,230] exit:label-link[227,230] enter:resource[230,260] enter:resource-destination[232,251] exit:resource-destination[232,251] enter:resource-title[254,258] exit:resource-title[254,258] exit:resource[230,260] exit:link[227,260] exit:chunk-text[129,260] exit:paragraph[129,261] end=261
```

## parses: tree

```
Root[0,261]
  children[0]: Paragraph[0,128]
    children[0]: Link[0,30] url[4,29]
      children: Text[1,2] value="a"
    children[1]: Text[30,31] value="\n"
    children[2]: Text[31,35] value="[a]("
    children[3]: Link[35,56] autolink url[36,55]
      children: Text[36,55] value="https://example.com"
    children[4]: Text[56,63] value="\"test\")"
    children[5]: Text[63,64] value="\n"
    children[6]: Link[64,94] url[68,93]
      children: Text[65,66] value="a"
    children[7]: Text[94,95] value="\n"
    children[8]: Text[95,99] value="[a]("
    children[9]: Link[99,120] autolink url[100,119]
      children: Text[100,119] value="https://example.com"
    children[10]: Text[120,127] value="(test))"
  children[1]: Paragraph[129,261]
    children[0]: Link[129,160] url[133,152] title[154,158]
      children: Text[130,131] value="a"
    children[1]: Text[160,161] value="\n"
    children[2]: Link[161,194] url[166,185] title[188,192]
      children: Text[162,163] value="a"
    children[3]: Text[194,195] value="\n"
    children[4]: Link[195,226] url[199,218] title[220,224]
      children: Text[196,197] value="a"
    children[5]: Text[226,227] value="\n"
    children[6]: Link[227,260] url[232,251] title[254,258]
      children: Text[228,229] value="a"
```

## prints {"mode":"beautify"}: code

```
[a](https://example.com"test")
[a](<https://example.com>"test")
[a](<https://example.com(test)>)
[a](<https://example.com>(test))

[a](https://example.com "test")
[a](https://example.com "test")
[a](https://example.com "test")
[a](https://example.com "test")
```

## prints {"mode":"copy"}: code

```
[a](https://example.com"test")
[a](<https://example.com>"test")
[a](https://example.com(test))
[a](<https://example.com>(test))

[a](https://example.com "test")
[a](<https://example.com> "test")
[a](https://example.com (test))
[a](<https://example.com> (test))

```
