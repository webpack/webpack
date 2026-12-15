## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,8] left-square-bracket[8,9] ident[9,12] delim[12,13] string[13,31|14,30] right-square-bracket[31,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,37] ident[37,42] colon[42,43] whitespace[43,44] ident[44,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] whitespace[50,52] comment[52,123|54,121|52,54]/* whitespace[123,124] ident[124,127] whitespace[127,128] ident[128,132] left-square-bracket[132,133] ident[133,136] delim[136,137] string[137,218|138,217] right-square-bracket[218,219] whitespace[219,220] left-curly-bracket[220,221] whitespace[221,224] ident[224,229] colon[229,230] whitespace[230,231] ident[231,234] semicolon[234,235] whitespace[235,236] right-curly-bracket[236,237] whitespace[237,239] ident[239,242] whitespace[242,243] left-curly-bracket[243,244] whitespace[244,247] delim[247,248] whitespace[248,249] ident[249,253] left-square-bracket[253,254] ident[254,257] delim[257,258] string[258,276|259,275] right-square-bracket[276,277] whitespace[277,278] left-curly-bracket[278,279] whitespace[279,284] ident[284,289] colon[289,290] whitespace[290,291] ident[291,294] semicolon[294,295] whitespace[295,298] right-curly-bracket[298,299] whitespace[299,303] comment[303,374|305,372|303,305]/* whitespace[374,377] delim[377,378] whitespace[378,379] ident[379,383] left-square-bracket[383,384] ident[384,387] delim[387,388] string[388,469|389,468] right-square-bracket[469,470] whitespace[470,471] left-curly-bracket[471,472] whitespace[472,477] ident[477,482] colon[482,483] whitespace[483,484] ident[484,487] semicolon[487,488] whitespace[488,491] right-curly-bracket[491,492] whitespace[492,493] right-curly-bracket[493,494] whitespace[494,495] end=495
```

## parses: tree

```
Stylesheet[0,495]
  rules[0]: QualifiedRule[0,50] block[33,50]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,8] value="span"
    prelude[3]: SimpleBlock[8,32] value="["
      value[0]: Ident[9,12] value="foo"
      value[1]: Delim[12,13] value="="
      value[2]: String[13,31] value="bar shortshort" value[14,30]
    prelude[4]: Whitespace[32,33] value=" "
    declarations: Declaration[37,47] name="color" name[37,42] value[44,47]
      value: Ident[44,47] value="red"
  rules[1]: QualifiedRule[124,237] block[220,237]
    prelude[0]: Ident[124,127] value="div"
    prelude[1]: Whitespace[127,128] value=" "
    prelude[2]: Ident[128,132] value="span"
    prelude[3]: SimpleBlock[132,219] value="["
      value[0]: Ident[133,136] value="foo"
      value[1]: Delim[136,137] value="="
      value[2]: String[137,218] value="bar long long longlong long long long long long long long long long long long" value[138,217]
    prelude[4]: Whitespace[219,220] value=" "
    declarations: Declaration[224,234] name="color" name[224,229] value[231,234]
      value: Ident[231,234] value="red"
  rules[2]: QualifiedRule[239,494] block[243,494]
    prelude[0]: Ident[239,242] value="div"
    prelude[1]: Whitespace[242,243] value=" "
    rules[0]: QualifiedRule[247,299] block[278,299]
      prelude[0]: Delim[247,248] value="&"
      prelude[1]: Whitespace[248,249] value=" "
      prelude[2]: Ident[249,253] value="span"
      prelude[3]: SimpleBlock[253,277] value="["
        value[0]: Ident[254,257] value="foo"
        value[1]: Delim[257,258] value="="
        value[2]: String[258,276] value="bar shortshort" value[259,275]
      prelude[4]: Whitespace[277,278] value=" "
      declarations: Declaration[284,294] name="color" name[284,289] value[291,294]
        value: Ident[291,294] value="red"
    rules[1]: QualifiedRule[377,492] block[471,492]
      prelude[0]: Delim[377,378] value="&"
      prelude[1]: Whitespace[378,379] value=" "
      prelude[2]: Ident[379,383] value="span"
      prelude[3]: SimpleBlock[383,470] value="["
        value[0]: Ident[384,387] value="foo"
        value[1]: Delim[387,388] value="="
        value[2]: String[388,469] value="bar long long longlong long long long long long long long long long long long" value[389,468]
      prelude[4]: Whitespace[470,471] value=" "
      declarations: Declaration[477,487] name="color" name[477,482] value[484,487]
        value: Ident[484,487] value="red"
```

## prints {"mode":"beautify"}: code

```
div span[foo="bar short\
short"] {
  color: red;
}
div span[foo="bar long long long\
long long long long long long long long long long long long"] {
  color: red;
}
div {
  & span[foo="bar short\
short"] {
    color: red;
  }
  & span[foo="bar long long long\
long long long long long long long long long long long long"] {
    color: red;
  }
}
```

## prints {"mode":"minify"}: code

```
div span[foo="bar long long long\
long long long long long long long long long long long long"],div span[foo="bar short\
short"]{color:red}div{& span[foo="bar long long long\
long long long long long long long long long long long long"],& span[foo="bar short\
short"]{color:red}}
```

## prints {"mode":"copy"}: code

```
div span[foo="bar short\
short"] {
  color: red;
}

/* Should not break before `span`, since it doesn't reach printWidth */
div span[foo="bar long long long\
long long long long long long long long long long long long"] {
  color: red;
}

div {
  & span[foo="bar short\
short"] {
    color: red;
  }

  /* Should not break before `span`, since it doesn't reach printWidth */
  & span[foo="bar long long long\
long long long long long long long long long long long long"] {
    color: red;
  }
}

```
