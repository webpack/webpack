## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,22|11,21] ident[22,25] comma[25,26] whitespace[26,27] ident[27,31] right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] whitespace[34,35] ident[35,36] whitespace[36,37] left-curly-bracket[37,38] whitespace[38,39] ident[39,51] colon[51,52] whitespace[52,53] ident[53,59] semicolon[59,60] whitespace[60,61] at-keyword[61,63|62,63] whitespace[63,64] left-curly-bracket[64,65] whitespace[65,66] ident[66,67] colon[67,68] whitespace[68,69] string[69,72|70,71] semicolon[72,73] whitespace[73,74] ident[74,75] colon[75,76] whitespace[76,77] ident[77,79] whitespace[79,80] right-curly-bracket[80,81] whitespace[81,82] right-curly-bracket[82,83] whitespace[83,84] ident[84,85] whitespace[85,86] left-curly-bracket[86,87] whitespace[87,88] ident[88,100] colon[100,101] whitespace[101,102] ident[102,108] semicolon[108,109] whitespace[109,110] ident[110,113] colon[113,114] whitespace[114,115] left-curly-bracket[115,116] right-curly-bracket[116,117] whitespace[117,118] right-curly-bracket[118,119] whitespace[119,120] ident[120,121] whitespace[121,122] left-curly-bracket[122,123] whitespace[123,124] ident[124,136] colon[136,137] whitespace[137,138] ident[138,144] semicolon[144,145] whitespace[145,146] at-keyword[146,148|147,148] whitespace[148,149] left-curly-bracket[149,150] right-curly-bracket[150,151] whitespace[151,152] ident[152,155] colon[155,156] whitespace[156,157] left-curly-bracket[157,158] right-curly-bracket[158,159] whitespace[159,160] right-curly-bracket[160,161] whitespace[161,162] ident[162,163] whitespace[163,164] left-curly-bracket[164,165] whitespace[165,166] ident[166,178] colon[178,179] whitespace[179,180] ident[180,186] semicolon[186,187] whitespace[187,188] ident[188,191] colon[191,192] whitespace[192,193] left-curly-bracket[193,194] right-curly-bracket[194,195] semicolon[195,196] whitespace[196,197] at-keyword[197,199|198,199] whitespace[199,200] left-parenthesis[200,201] semicolon[201,202] right-parenthesis[202,203] whitespace[203,204] left-curly-bracket[204,205] right-curly-bracket[205,206] whitespace[206,207] right-curly-bracket[207,208] whitespace[208,209] end=209
```

## parses: tree

```
Stylesheet[0,209]
  rules[0]: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="light-dark" name[11,21]
        value[0]: Ident[22,25] value="red"
        value[1]: Comma[25,26] value=","
        value[2]: Whitespace[26,27] value=" "
        value[3]: Ident[27,31] value="blue"
  rules[1]: QualifiedRule[35,83] block[37,83]
    prelude[0]: Ident[35,36] value="a"
    prelude[1]: Whitespace[36,37] value=" "
    declarations: Declaration[39,59] name="color-scheme" name[39,51] value[53,59]
      value: Ident[53,59] value="normal"
    rules: AtRule[61,81] name="a" name[62,63] block[64,81]
      prelude: Whitespace[63,64] value=" "
      declarations[0]: Declaration[66,72] name="b" name[66,67] value[69,72]
        value: String[69,72] value="}" value[70,71]
      declarations[1]: Declaration[74,80] name="c" name[74,75] value[77,79]
        value: Ident[77,79] value="}"
  rules[2]: QualifiedRule[84,119] block[86,119]
    prelude[0]: Ident[84,85] value="c"
    prelude[1]: Whitespace[85,86] value=" "
    declarations[0]: Declaration[88,108] name="color-scheme" name[88,100] value[102,108]
      value: Ident[102,108] value="normal"
    declarations[1]: Declaration[110,118] name="--b" name[110,113] value[115,117]
      value: SimpleBlock[115,117] value="{"
  rules[3]: QualifiedRule[120,161] block[122,161]
    prelude[0]: Ident[120,121] value="d"
    prelude[1]: Whitespace[121,122] value=" "
    declarations[0]: Declaration[124,144] name="color-scheme" name[124,136] value[138,144]
      value: Ident[138,144] value="normal"
    declarations[1]: Declaration[152,160] name="--b" name[152,155] value[157,159]
      value: SimpleBlock[157,159] value="{"
    rules: AtRule[146,151] name="a" name[147,148] block[149,151]
      prelude: Whitespace[148,149] value=" "
  rules[4]: QualifiedRule[162,208] block[164,208]
    prelude[0]: Ident[162,163] value="e"
    prelude[1]: Whitespace[163,164] value=" "
    declarations[0]: Declaration[166,186] name="color-scheme" name[166,178] value[180,186]
      value: Ident[180,186] value="normal"
    declarations[1]: Declaration[188,195] name="--b" name[188,191] value[193,195]
      value: SimpleBlock[193,195] value="{"
    rules: AtRule[197,206] name="a" name[198,199] block[204,206]
      prelude[0]: Whitespace[199,200] value=" "
      prelude[1]: SimpleBlock[200,203] value="("
        value: Semicolon[201,202] value=";"
      prelude[2]: Whitespace[203,204] value=" "
```

## prints {"mode":"beautify"}: code

```
b {
  color: light-dark(red, blue);
}
a {
  color-scheme: normal;
  @a {
    b: "}";
    c: \};
  }
}
c {
  color-scheme: normal;
  --b: {};
}
d {
  color-scheme: normal;
  @a {
  }
  --b: {};
}
e {
  color-scheme: normal;
  --b: {};
  @a (;) {
  }
}

```

## prints {"mode":"minify"}: code

```
b{color:light-dark(red,blue)}a{color-scheme:normal;@a{b:"}";c:\}}}c{color-scheme:normal;--b:{}}d{color-scheme:normal;@a{}--b:{}}e{color-scheme:normal;--b:{};@a (;){}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","safari 15.4"]}}: code

```
b{color:var(--webpack-light,red)var(--webpack-dark,blue)}a{color-scheme:normal;@a{b:"}";c:\}}--webpack-light:initial;--webpack-dark:}c{color-scheme:normal;--b:{};--webpack-light:initial;--webpack-dark:}d{color-scheme:normal;@a{}--b:{};--webpack-light:initial;--webpack-dark:}e{color-scheme:normal;--b:{};@a (;){}--webpack-light:initial;--webpack-dark:}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
b { color: light-dark(red, blue) }
a { color-scheme: normal; @a { b: "}"; c: \} } }
c { color-scheme: normal; --b: {} }
d { color-scheme: normal; @a {} --b: {} }
e { color-scheme: normal; --b: {}; @a (;) {} }

```
