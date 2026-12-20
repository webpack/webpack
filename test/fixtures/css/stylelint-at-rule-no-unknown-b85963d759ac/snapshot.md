## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] left-curly-bracket[11,12] whitespace[12,13] ident[13,24] colon[24,25] whitespace[25,26] ident[26,37] semicolon[37,38] whitespace[38,39] ident[39,42] colon[42,43] whitespace[43,44] function[44,50|44,49] string[50,61|51,60] right-parenthesis[61,62] comma[62,63] whitespace[63,64] url[64,85|68,84] semicolon[85,86] whitespace[86,87] right-curly-bracket[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules: AtRule[0,88] name="font-face" name[1,10] block[11,88]
    prelude: Whitespace[10,11] value=" "
    declarations[0]: Declaration[13,37] name="font-family" name[13,24] value[26,37]
      value: Ident[26,37] value="MyHelvetica"
    declarations[1]: Declaration[39,85] name="src" name[39,42] value[44,85]
      value[0]: Function[44,62] name="local" name[44,49]
        value: String[50,61] value="Helvetica" value[51,60]
      value[1]: Comma[62,63] value=","
      value[2]: Whitespace[63,64] value=" "
      value[3]: Url[64,85] value="MgOpenModern.ttf" value[68,84]
```

## prints {"mode":"beautify"}: code

```
@font-face {
  font-family: MyHelvetica;
  src: local("Helvetica"), url(MgOpenModern.ttf);
}

```

## prints {"mode":"minify"}: code

```
@font-face{font-family:MyHelvetica;src:local("Helvetica"),url(MgOpenModern.ttf)}
```

## prints {"mode":"copy"}: code

```
@font-face { font-family: MyHelvetica; src: local("Helvetica"), url(MgOpenModern.ttf); }
```
