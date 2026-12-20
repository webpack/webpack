## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] function[9,13|9,12] ident[13,28] comma[28,29] hash[29,33|30,33]# right-parenthesis[33,34] function[34,38|34,37] ident[38,52] comma[52,53] hash[53,57|54,57] right-parenthesis[57,58] right-curly-bracket[58,59] delim[59,60] ident[60,61] left-curly-bracket[61,62] ident[62,74] colon[74,75] ident[75,80] whitespace[80,81] ident[81,85] semicolon[85,86] ident[86,101] colon[101,102] ident[102,105] semicolon[105,106] ident[106,121] colon[121,122] ident[122,129] semicolon[129,130] ident[130,144] colon[144,145] right-curly-bracket[145,146] at-keyword[146,152|147,152] whitespace[152,153] left-parenthesis[153,154] ident[154,174] colon[174,175] ident[175,179] right-parenthesis[179,180] left-curly-bracket[180,181] delim[181,182] ident[182,183] left-curly-bracket[183,184] ident[184,199] colon[199,200] semicolon[200,201] ident[201,215] colon[215,216] ident[216,223] right-curly-bracket[223,224] right-curly-bracket[224,225] colon[225,226] function[226,232|226,231] colon[232,233] ident[233,237] right-parenthesis[237,238] left-curly-bracket[238,239] ident[239,254] colon[254,255] ident[255,262] semicolon[262,263] ident[263,277] colon[277,278] right-curly-bracket[278,279] end=279
```

## parses: tree

```
Stylesheet[0,279]
  rules[0]: QualifiedRule[0,59] block[2,59]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,58] name="color" name[3,8] value[9,58]
      value[0]: Function[9,34] name="var" name[9,12]
        value[0]: Ident[13,28] value="--webpack-light"
        value[1]: Comma[28,29] value=","
        value[2]: Hash[29,33] value="fff" id name[30,33]
      value[1]: Function[34,58] name="var" name[34,37]
        value[0]: Ident[38,52] value="--webpack-dark"
        value[1]: Comma[52,53] value=","
        value[2]: Hash[53,57] value="000" name[54,57]
  rules[1]: QualifiedRule[59,146] block[61,146]
    prelude[0]: Delim[59,60] value="."
    prelude[1]: Ident[60,61] value="b"
    declarations[0]: Declaration[62,85] name="color-scheme" name[62,74] value[75,85]
      value[0]: Ident[75,80] value="light"
      value[1]: Whitespace[80,81] value=" "
      value[2]: Ident[81,85] value="dark"
    declarations[1]: Declaration[86,105] name="--webpack-light" name[86,101] value[102,105]
      value: Ident[102,105] value="red"
    declarations[2]: Declaration[106,129] name="--webpack-light" name[106,121] value[122,129]
      value: Ident[122,129] value="initial"
    declarations[3]: Declaration[130,145] name="--webpack-dark" name[130,144]
  rules[2]: AtRule[146,225] name="media" name[147,152] block[180,225]
    prelude[0]: Whitespace[152,153] value=" "
    prelude[1]: SimpleBlock[153,180] value="("
      value[0]: Ident[154,174] value="prefers-color-scheme"
      value[1]: Colon[174,175] value=":"
      value[2]: Ident[175,179] value="dark"
    rules: QualifiedRule[181,224] block[183,224]
      prelude[0]: Delim[181,182] value="."
      prelude[1]: Ident[182,183] value="b"
      declarations[0]: Declaration[184,200] name="--webpack-light" name[184,199]
      declarations[1]: Declaration[201,223] name="--webpack-dark" name[201,215] value[216,223]
        value: Ident[216,223] value="initial"
  rules[3]: QualifiedRule[225,279] block[238,279]
    prelude[0]: Colon[225,226] value=":"
    prelude[1]: Function[226,238] name="where" name[226,231]
      value[0]: Colon[232,233] value=":"
      value[1]: Ident[233,237] value="root"
    declarations[0]: Declaration[239,262] name="--webpack-light" name[239,254] value[255,262]
      value: Ident[255,262] value="initial"
    declarations[1]: Declaration[263,278] name="--webpack-dark" name[263,277]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: var(--webpack-light, #fff) var(--webpack-dark, #000);
}
.b {
  color-scheme: light dark;
  --webpack-light: red;
  --webpack-light: initial;
  --webpack-dark:;
}
@media (prefers-color-scheme: dark) {
  .b {
    --webpack-light:;
    --webpack-dark: initial;
  }
}
:where(:root) {
  --webpack-light: initial;
  --webpack-dark:;
}

```

## prints {"mode":"minify"}: code

```
.a{color:var(--webpack-light,#fff)var(--webpack-dark,#000)}.b{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){.b{--webpack-light:;--webpack-dark:initial}}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
.a{color:var(--webpack-light,#fff)var(--webpack-dark,#000)}.b{color-scheme:light dark;--webpack-light:red;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){.b{--webpack-light:;--webpack-dark:initial}}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
.a{color:var(--webpack-light,#fff)var(--webpack-dark,#000)}.b{color-scheme:light dark;--webpack-light:red;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){.b{--webpack-light:;--webpack-dark:initial}}:where(:root){--webpack-light:initial;--webpack-dark:}
```
