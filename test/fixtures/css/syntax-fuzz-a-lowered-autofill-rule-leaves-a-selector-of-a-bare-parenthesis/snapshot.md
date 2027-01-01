## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,2] right-square-bracket[2,3] colon[3,4] ident[4,12] delim[12,13] ident[13,14] comma[14,15] left-parenthesis[15,16] right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,28] colon[28,29] ident[29,36] right-curly-bracket[36,37] whitespace[37,38] left-square-bracket[38,39] ident[39,40] right-square-bracket[40,41] colon[41,42] ident[42,50] delim[50,51] ident[51,52] comma[52,53] function[53,55|53,54] right-parenthesis[55,56] left-curly-bracket[56,57] ident[57,67] colon[67,68] ident[68,75] right-curly-bracket[75,76] whitespace[76,77] colon[77,78] ident[78,86] comma[86,87] ident[87,88] whitespace[88,89] left-parenthesis[89,90] ident[90,91] right-parenthesis[91,92] left-curly-bracket[92,93] ident[93,98] colon[98,99] ident[99,102] right-curly-bracket[102,103] whitespace[103,104] colon[104,105] ident[105,113] comma[113,114] function[114,118|114,117] ident[118,119] right-parenthesis[119,120] left-curly-bracket[120,121] ident[121,126] colon[126,127] ident[127,130] right-curly-bracket[130,131] whitespace[131,132] colon[132,133] ident[133,141] comma[141,142] delim[142,143] function[143,148|143,147] ident[148,149] right-parenthesis[149,150] left-curly-bracket[150,151] ident[151,156] colon[156,157] ident[157,160] right-curly-bracket[160,161] whitespace[161,162] colon[162,163] ident[163,171] comma[171,172] colon[172,173] function[173,179|173,178] ident[179,180] right-parenthesis[180,181] left-curly-bracket[181,182] ident[182,187] colon[187,188] ident[188,191] right-curly-bracket[191,192] whitespace[192,193] colon[193,194] ident[194,202] comma[202,203] ident[203,204] colon[204,205] function[205,208|205,207] ident[208,209] right-parenthesis[209,210] colon[210,211] function[211,215|211,214] ident[215,216] right-parenthesis[216,217] colon[217,218] colon[218,219] function[219,227|219,226] ident[227,228] right-parenthesis[228,229] left-curly-bracket[229,230] ident[230,235] colon[235,236] ident[236,239] right-curly-bracket[239,240] whitespace[240,241] colon[241,242] ident[242,250] comma[250,251] colon[251,252] ident[252,420] delim[420,421] function[421,423|421,422] ident[423,424] right-parenthesis[424,425] left-curly-bracket[425,426] ident[426,431] colon[431,432] ident[432,435] right-curly-bracket[435,436] whitespace[436,437] end=437
```

## parses: tree

```
Stylesheet[0,437]
  rules[0]: QualifiedRule[0,37] block[17,37]
    prelude[0]: SimpleBlock[0,3] value="["
      value: Ident[1,2] value="a"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Ident[4,12] value="autofill"
    prelude[3]: Delim[12,13] value="."
    prelude[4]: Ident[13,14] value="a"
    prelude[5]: Comma[14,15] value=","
    prelude[6]: SimpleBlock[15,17] value="("
    declarations: Declaration[18,36] name="flex-basis" name[18,28] value[29,36]
      value: Ident[29,36] value="content"
  rules[1]: QualifiedRule[38,76] block[56,76]
    prelude[0]: SimpleBlock[38,41] value="["
      value: Ident[39,40] value="a"
    prelude[1]: Colon[41,42] value=":"
    prelude[2]: Ident[42,50] value="autofill"
    prelude[3]: Delim[50,51] value="."
    prelude[4]: Ident[51,52] value="a"
    prelude[5]: Comma[52,53] value=","
    prelude[6]: Function[53,56] name="a" name[53,54]
    declarations: Declaration[57,75] name="flex-basis" name[57,67] value[68,75]
      value: Ident[68,75] value="content"
  rules[2]: QualifiedRule[77,103] block[92,103]
    prelude[0]: Colon[77,78] value=":"
    prelude[1]: Ident[78,86] value="autofill"
    prelude[2]: Comma[86,87] value=","
    prelude[3]: Ident[87,88] value="a"
    prelude[4]: Whitespace[88,89] value=" "
    prelude[5]: SimpleBlock[89,92] value="("
      value: Ident[90,91] value="b"
    declarations: Declaration[93,102] name="color" name[93,98] value[99,102]
      value: Ident[99,102] value="red"
  rules[3]: QualifiedRule[104,131] block[120,131]
    prelude[0]: Colon[104,105] value=":"
    prelude[1]: Ident[105,113] value="autofill"
    prelude[2]: Comma[113,114] value=","
    prelude[3]: Function[114,120] name="a(" name[114,117]
      value: Ident[118,119] value="b"
    declarations: Declaration[121,130] name="color" name[121,126] value[127,130]
      value: Ident[127,130] value="red"
  rules[4]: QualifiedRule[132,161] block[150,161]
    prelude[0]: Colon[132,133] value=":"
    prelude[1]: Ident[133,141] value="autofill"
    prelude[2]: Comma[141,142] value=","
    prelude[3]: Delim[142,143] value="."
    prelude[4]: Function[143,150] name="a:b" name[143,147]
      value: Ident[148,149] value="c"
    declarations: Declaration[151,160] name="color" name[151,156] value[157,160]
      value: Ident[157,160] value="red"
  rules[5]: QualifiedRule[162,192] block[181,192]
    prelude[0]: Colon[162,163] value=":"
    prelude[1]: Ident[163,171] value="autofill"
    prelude[2]: Comma[171,172] value=","
    prelude[3]: Colon[172,173] value=":"
    prelude[4]: Function[173,181] name="is" name[173,178]
      value: Ident[179,180] value="b"
    declarations: Declaration[182,191] name="color" name[182,187] value[188,191]
      value: Ident[188,191] value="red"
  rules[6]: QualifiedRule[193,240] block[229,240]
    prelude[0]: Colon[193,194] value=":"
    prelude[1]: Ident[194,202] value="autofill"
    prelude[2]: Comma[202,203] value=","
    prelude[3]: Ident[203,204] value="a"
    prelude[4]: Colon[204,205] value=":"
    prelude[5]: Function[205,210] name="is" name[205,207]
      value: Ident[208,209] value="b"
    prelude[6]: Colon[210,211] value=":"
    prelude[7]: Function[211,217] name="not" name[211,214]
      value: Ident[215,216] value="c"
    prelude[8]: Colon[217,218] value=":"
    prelude[9]: Colon[218,219] value=":"
    prelude[10]: Function[219,229] name="slotted" name[219,226]
      value: Ident[227,228] value="d"
    declarations: Declaration[230,239] name="color" name[230,235] value[236,239]
      value: Ident[236,239] value="red"
  rules[7]: QualifiedRule[241,436] block[425,436]
    prelude[0]: Colon[241,242] value=":"
    prelude[1]: Ident[242,250] value="autofill"
    prelude[2]: Comma[250,251] value=","
    prelude[3]: Colon[251,252] value=":"
    prelude[4]: Ident[252,420] value="������������������������"
    prelude[5]: Delim[420,421] value="."
    prelude[6]: Function[421,425] name="b" name[421,422]
      value: Ident[423,424] value="c"
    declarations: Declaration[426,435] name="color" name[426,431] value[432,435]
      value: Ident[432,435] value="red"
```

## prints {"mode":"beautify"}: code

```
[a]:autofill.a,
() {
  flex-basis: content;
}
[a]:autofill.a,
a() {
  flex-basis: content;
}
:autofill,
a (b) {
  color: red;
}
:autofill,
a\((b) {
  color: red;
}
:autofill,
.a\:b(c) {
  color: red;
}
:autofill,
:\69 s(b) {
  color: red;
}
:autofill,
a:is(b):not(c)::slotted(d) {
  color: red;
}
:autofill,
:\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa.b(c) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
(),[a]:autofill.a{flex-basis:content}a(),[a]:autofill.a{flex-basis:content}:autofill,a (b){color:red}:autofill,a\((b){color:red}.a\:b(c),:autofill{color:red}:autofill,b{color:red}:autofill,a:is(b):not(c)::slotted(d){color:red}:\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa.b(c),:autofill{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
(),[a]:autofill.a{flex-basis:content}a(),[a]:autofill.a{flex-basis:content}:autofill,a (b){color:red}:autofill,a\((b){color:red}.a\:b(c),:autofill{color:red}:autofill,b{color:red}:-webkit-autofill{color:red}:autofill,a:is(b):not(c)::slotted(d){color:red}:\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa.b(c),:autofill{color:red}
```

## prints {"mode":"copy"}: code

```
[a]:autofill.a,(){flex-basis:content}
[a]:autofill.a,a(){flex-basis:content}
:autofill,a (b){color:red}
:autofill,a\((b){color:red}
:autofill,.a\:b(c){color:red}
:autofill,:\69 s(b){color:red}
:autofill,a:is(b):not(c)::slotted(d){color:red}
:autofill,:\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa\aaaaaa.b(c){color:red}

```
