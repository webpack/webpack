## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,15] colon[15,16] ident[16,32] delim[32,33] ident[33,42] delim[42,43] function[43,52|43,51] ident[52,65] delim[65,66] string[66,77|67,76] comma[77,78] ident[78,89] delim[89,90] string[90,101|91,100] right-parenthesis[101,102] right-curly-bracket[102,103] whitespace[103,104] ident[104,105] left-curly-bracket[105,106] ident[106,116] colon[116,117] string[117,170|118,169] semicolon[170,171] ident[171,177] colon[177,178] ident[178,184] colon[184,185] ident[185,201] delim[201,202] ident[202,211] delim[211,212] function[212,218|212,217] ident[218,225] delim[225,226] number[226,228]integer right-parenthesis[228,229] right-curly-bracket[229,230] whitespace[230,231] ident[231,232] left-curly-bracket[232,233] ident[233,239] colon[239,240] ident[240,244] right-curly-bracket[244,245] whitespace[245,246] end=246
```

## parses: tree

```
Stylesheet[0,246]
  rules[0]: QualifiedRule[0,103] block[1,103]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,102] name="filter" name[2,8] value[9,102]
      value[0]: Ident[9,15] value="progid"
      value[1]: Colon[15,16] value=":"
      value[2]: Ident[16,32] value="DXImageTransform"
      value[3]: Delim[32,33] value="."
      value[4]: Ident[33,42] value="Microsoft"
      value[5]: Delim[42,43] value="."
      value[6]: Function[43,102] name="gradient" name[43,51]
        value[0]: Ident[52,65] value="startColorstr"
        value[1]: Delim[65,66] value="="
        value[2]: String[66,77] value="#80000000" value[67,76]
        value[3]: Comma[77,78] value=","
        value[4]: Ident[78,89] value="endColorstr"
        value[5]: Delim[89,90] value="="
        value[6]: String[90,101] value="#80000000" value[91,100]
  rules[1]: QualifiedRule[104,230] block[105,230]
    prelude: Ident[104,105] value="b"
    declarations[0]: Declaration[106,170] name="-ms-filter" name[106,116] value[117,170]
      value: String[117,170] value="progid:DXImageTransform.Microsoft.Alpha(Opacity=50)" value[118,169]
    declarations[1]: Declaration[171,229] name="filter" name[171,177] value[178,229]
      value[0]: Ident[178,184] value="PROGID"
      value[1]: Colon[184,185] value=":"
      value[2]: Ident[185,201] value="DXImageTransform"
      value[3]: Delim[201,202] value="."
      value[4]: Ident[202,211] value="Microsoft"
      value[5]: Delim[211,212] value="."
      value[6]: Function[212,229] name="Alpha" name[212,217]
        value[0]: Ident[218,225] value="Opacity"
        value[1]: Delim[225,226] value="="
        value[2]: Number[226,228] value=50 integer value[226,228]
  rules[2]: QualifiedRule[231,245] block[232,245]
    prelude: Ident[231,232] value="c"
    declarations: Declaration[233,244] name="filter" name[233,239] value[240,244]
      value: Ident[240,244] value="NONE"
```

## prints {"mode":"beautify"}: code

```
a {
  filter: progid:DXImageTransform.Microsoft.gradient(startColorstr='#80000000',endColorstr='#80000000');
}
b {
  -ms-filter: "progid:DXImageTransform.Microsoft.Alpha(Opacity=50)";
  filter: PROGID:DXImageTransform.Microsoft.Alpha(Opacity=50);
}
c {
  filter: none;
}

```

## prints {"mode":"minify"}: code

```
a{filter:progid:DXImageTransform.Microsoft.gradient(startColorstr="#80000000",endColorstr="#80000000")}b{-ms-filter:"progid:DXImageTransform.Microsoft.Alpha(Opacity=50)";filter:PROGID:DXImageTransform.Microsoft.Alpha(Opacity=50)}c{filter:none}
```

## prints {"mode":"copy"}: code

```
a{filter:progid:DXImageTransform.Microsoft.gradient(startColorstr='#80000000',endColorstr='#80000000')}
b{-ms-filter:"progid:DXImageTransform.Microsoft.Alpha(Opacity=50)";filter:PROGID:DXImageTransform.Microsoft.Alpha(Opacity=50)}
c{filter:NONE}

```
