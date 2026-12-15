## tokenizes: tokens

```
at-keyword[0,8|1,8] whitespace[8,9] string[9,23|10,22] semicolon[23,24] whitespace[24,25] at-keyword[25,33|26,33] whitespace[33,34] string[34,44|35,43] semicolon[44,45] whitespace[45,46] at-keyword[46,54|47,54] whitespace[54,55] left-parenthesis[55,56] string[56,66|57,65] right-parenthesis[66,67] semicolon[67,68] whitespace[68,69] at-keyword[69,76|70,76] whitespace[76,77] string[77,87|78,86] semicolon[87,88] whitespace[88,89] at-keyword[89,99|90,99] whitespace[99,100] ident[100,103] whitespace[103,104] string[104,132|105,131] semicolon[132,133] whitespace[133,134] at-keyword[134,143|135,143] whitespace[143,144] ident[144,150] whitespace[150,151] left-curly-bracket[151,152] whitespace[152,155] ident[155,161] colon[161,162] whitespace[162,163] string[163,173|164,172] semicolon[173,174] whitespace[174,177] ident[177,190] colon[190,191] whitespace[191,192] string[192,202|193,201] semicolon[202,203] whitespace[203,204] right-curly-bracket[204,205] whitespace[205,206] at-keyword[206,215|207,215] whitespace[215,216] function[216,223|216,222] right-parenthesis[223,224] whitespace[224,225] left-curly-bracket[225,226] whitespace[226,229] ident[229,235] colon[235,236] whitespace[236,237] string[237,247|238,246] semicolon[247,248] whitespace[248,249] right-curly-bracket[249,250] whitespace[250,251] ident[251,252] left-square-bracket[252,253] ident[253,258] delim[258,259] string[259,266|260,265] right-square-bracket[266,267] whitespace[267,268] left-curly-bracket[268,269] whitespace[269,272] ident[272,278] colon[278,279] whitespace[279,280] string[280,290|281,289] semicolon[290,291] whitespace[291,294] ident[294,301] colon[301,302] whitespace[302,303] function[303,307|303,306] ident[307,313] comma[313,314] whitespace[314,315] string[315,325|316,324] right-parenthesis[325,326] semicolon[326,327] whitespace[327,330] ident[330,335] colon[335,336] whitespace[336,337] left-curly-bracket[337,338] whitespace[338,339] string[339,349|340,348] whitespace[349,350] right-curly-bracket[350,351] semicolon[351,352] whitespace[352,353] right-curly-bracket[353,354] whitespace[354,355] at-keyword[355,364|356,364] whitespace[364,365] left-parenthesis[365,366] ident[366,373] colon[373,374] whitespace[374,375] string[375,385|376,384] right-parenthesis[385,386] whitespace[386,387] left-curly-bracket[387,388] whitespace[388,391] ident[391,392] whitespace[392,393] left-curly-bracket[393,394] whitespace[394,395] ident[395,402] colon[402,403] whitespace[403,404] string[404,411|405,410] semicolon[411,412] whitespace[412,413] right-curly-bracket[413,414] whitespace[414,415] right-curly-bracket[415,416] whitespace[416,417] end=417
```

## parses: tree

```
Stylesheet[0,417]
  rules[0]: AtRule[0,23] name="charset" name[1,8]
    prelude[0]: Whitespace[8,9] value=" "
    prelude[1]: String[9,23] value="windows-1252" value[10,22]
  rules[1]: AtRule[25,44] name="unknown" name[26,33]
    prelude[0]: Whitespace[33,34] value=" "
    prelude[1]: String[34,44] value="authored" value[35,43]
  rules[2]: AtRule[46,67] name="unknown" name[47,54]
    prelude[0]: Whitespace[54,55] value=" "
    prelude[1]: SimpleBlock[55,67] value="("
      value: String[56,66] value="authored" value[57,65]
  rules[3]: AtRule[69,87] name="import" name[70,76]
    prelude[0]: Whitespace[76,77] value=" "
    prelude[1]: String[77,87] value="file.css" value[78,86]
  rules[4]: AtRule[89,132] name="namespace" name[90,99]
    prelude[0]: Whitespace[99,100] value=" "
    prelude[1]: Ident[100,103] value="svg"
    prelude[2]: Whitespace[103,104] value=" "
    prelude[3]: String[104,132] value="http://www.w3.org/2000/svg" value[105,131]
  rules[5]: AtRule[134,205] name="property" name[135,143] block[151,205]
    prelude[0]: Whitespace[143,144] value=" "
    prelude[1]: Ident[144,150] value="--text"
    prelude[2]: Whitespace[150,151] value=" "
    declarations[0]: Declaration[155,173] name="syntax" name[155,161] value[163,173]
      value: String[163,173] value="<string>" value[164,172]
    declarations[1]: Declaration[177,202] name="initial-value" name[177,190] value[192,202]
      value: String[192,202] value="authored" value[193,201]
  rules[6]: AtRule[206,250] name="function" name[207,215] block[225,250]
    prelude[0]: Whitespace[215,216] value=" "
    prelude[1]: Function[216,224] name="--text" name[216,222]
    prelude[2]: Whitespace[224,225] value=" "
    declarations: Declaration[229,247] name="result" name[229,235] value[237,247]
      value: String[237,247] value="authored" value[238,246]
  rules[7]: QualifiedRule[251,354] block[268,354]
    prelude[0]: Ident[251,252] value="a"
    prelude[1]: SimpleBlock[252,267] value="["
      value[0]: Ident[253,258] value="title"
      value[1]: Delim[258,259] value="="
      value[2]: String[259,266] value="hello" value[260,265]
    prelude[2]: Whitespace[267,268] value=" "
    declarations[0]: Declaration[272,290] name="--text" name[272,278] value[280,290]
      value: String[280,290] value="authored" value[281,289]
    declarations[1]: Declaration[294,326] name="content" name[294,301] value[303,326]
      value: Function[303,326] name="var" name[303,306]
        value[0]: Ident[307,313] value="--text"
        value[1]: Comma[313,314] value=","
        value[2]: Whitespace[314,315] value=" "
        value[3]: String[315,325] value="authored" value[316,324]
    declarations[2]: Declaration[330,351] name="token" name[330,335] value[337,351]
      value: SimpleBlock[337,351] value="{"
        value[0]: Whitespace[338,339] value=" "
        value[1]: String[339,349] value="authored" value[340,348]
        value[2]: Whitespace[349,350] value=" "
  rules[8]: AtRule[355,416] name="supports" name[356,364] block[387,416]
    prelude[0]: Whitespace[364,365] value=" "
    prelude[1]: SimpleBlock[365,386] value="("
      value[0]: Ident[366,373] value="content"
      value[1]: Colon[373,374] value=":"
      value[2]: Whitespace[374,375] value=" "
      value[3]: String[375,385] value="authored" value[376,384]
    prelude[2]: Whitespace[386,387] value=" "
    rules: QualifiedRule[391,414] block[393,414]
      prelude[0]: Ident[391,392] value="a"
      prelude[1]: Whitespace[392,393] value=" "
      declarations: Declaration[395,411] name="content" name[395,402] value[404,411]
        value: String[404,411] value="hello" value[405,410]
```

## prints {"mode":"beautify"}: code

```
@charset 'windows-1252';
@unknown "authored";
@unknown ("authored");
@import "file.css";
@namespace svg "http://www.w3.org/2000/svg";
@property --text {
  syntax: "<string>";
  initial-value: 'authored';
}
@function --text() {
  result: 'authored';
}
a[title="hello"] {
  --text: 'authored';
  content: var(--text, 'authored');
  token: { 'authored' };
}
@supports (content: "authored") {
  a {
    content: "hello";
  }
}

```

## prints {"mode":"minify"}: code

```
@unknown "authored";@unknown ("authored");@import "file.css";@namespace svg "http://www.w3.org/2000/svg";@property --text{syntax:"<string>";initial-value:'authored'}@function --text(){result:'authored'}a[title=hello]{--text:'authored';content:var(--text,"authored");token:{'authored'}}@supports(content:"authored"){a{content:"hello"}}
```

## prints {"mode":"minify","source":"input.css"}: code

```
@unknown "authored";@unknown ("authored");@import "file.css";@namespace svg "http://www.w3.org/2000/svg";@property --text{syntax:"<string>";initial-value:'authored'}@function --text(){result:'authored'}a[title=hello]{--text:'authored';content:var(--text,"authored");token:{'authored'}}@supports(content:"authored"){a{content:"hello"}}
```

## prints {"mode":"copy"}: code

```
@charset 'windows-1252';
@unknown 'authored';
@unknown ('authored');
@import 'file.css';
@namespace svg 'http://www.w3.org/2000/svg';
@property --text {
  syntax: '<string>';
  initial-value: 'authored';
}
@function --text() {
  result: 'authored';
}
a[title='hello'] {
  --text: 'authored';
  content: var(--text, 'authored');
  token: { 'authored' };
}
@supports (content: 'authored') {
  a { content: 'hello'; }
}

```
