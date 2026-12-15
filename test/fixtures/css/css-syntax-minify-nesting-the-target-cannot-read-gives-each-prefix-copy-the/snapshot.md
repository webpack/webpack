## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,21] left-curly-bracket[21,22] ident[22,34] colon[34,35] ident[35,40] whitespace[40,41] ident[41,45] semicolon[45,46] ident[46,61] colon[61,62] ident[62,69] semicolon[69,70] ident[70,84] colon[84,85] right-curly-bracket[85,86] ident[86,87] colon[87,88] ident[88,98] left-curly-bracket[98,99] ident[99,111] colon[111,112] ident[112,117] whitespace[117,118] ident[118,122] semicolon[122,123] ident[123,138] colon[138,139] ident[139,146] semicolon[146,147] ident[147,161] colon[161,162] right-curly-bracket[162,163] at-keyword[163,169|164,169] whitespace[169,170] left-parenthesis[170,171] ident[171,191] colon[191,192] ident[192,196] right-parenthesis[196,197] left-curly-bracket[197,198] ident[198,199] colon[199,200] ident[200,219] left-curly-bracket[219,220] ident[220,235] colon[235,236] semicolon[236,237] ident[237,251] colon[251,252] ident[252,259] right-curly-bracket[259,260] ident[260,261] colon[261,262] ident[262,272] left-curly-bracket[272,273] ident[273,288] colon[288,289] semicolon[289,290] ident[290,304] colon[304,305] ident[305,312] right-curly-bracket[312,313] right-curly-bracket[313,314] ident[314,315] left-curly-bracket[315,316] ident[316,321] colon[321,322] function[322,326|322,325] ident[326,341] comma[341,342] ident[342,345] right-parenthesis[345,346] function[346,350|346,349] ident[350,364] comma[364,365] ident[365,369] right-parenthesis[369,370] right-curly-bracket[370,371] colon[371,372] function[372,378|372,377] colon[378,379] ident[379,383] right-parenthesis[383,384] left-curly-bracket[384,385] ident[385,400] colon[400,401] ident[401,408] semicolon[408,409] ident[409,423] colon[423,424] right-curly-bracket[424,425] end=425
```

## parses: tree

```
Stylesheet[0,425]
  rules[0]: QualifiedRule[0,86] block[21,86]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,21] value="-webkit-full-screen"
    declarations[0]: Declaration[22,45] name="color-scheme" name[22,34] value[35,45]
      value[0]: Ident[35,40] value="light"
      value[1]: Whitespace[40,41] value=" "
      value[2]: Ident[41,45] value="dark"
    declarations[1]: Declaration[46,69] name="--webpack-light" name[46,61] value[62,69]
      value: Ident[62,69] value="initial"
    declarations[2]: Declaration[70,85] name="--webpack-dark" name[70,84]
  rules[1]: QualifiedRule[86,163] block[98,163]
    prelude[0]: Ident[86,87] value="a"
    prelude[1]: Colon[87,88] value=":"
    prelude[2]: Ident[88,98] value="fullscreen"
    declarations[0]: Declaration[99,122] name="color-scheme" name[99,111] value[112,122]
      value[0]: Ident[112,117] value="light"
      value[1]: Whitespace[117,118] value=" "
      value[2]: Ident[118,122] value="dark"
    declarations[1]: Declaration[123,146] name="--webpack-light" name[123,138] value[139,146]
      value: Ident[139,146] value="initial"
    declarations[2]: Declaration[147,162] name="--webpack-dark" name[147,161]
  rules[2]: AtRule[163,314] name="media" name[164,169] block[197,314]
    prelude[0]: Whitespace[169,170] value=" "
    prelude[1]: SimpleBlock[170,197] value="("
      value[0]: Ident[171,191] value="prefers-color-scheme"
      value[1]: Colon[191,192] value=":"
      value[2]: Ident[192,196] value="dark"
    rules[0]: QualifiedRule[198,260] block[219,260]
      prelude[0]: Ident[198,199] value="a"
      prelude[1]: Colon[199,200] value=":"
      prelude[2]: Ident[200,219] value="-webkit-full-screen"
      declarations[0]: Declaration[220,236] name="--webpack-light" name[220,235]
      declarations[1]: Declaration[237,259] name="--webpack-dark" name[237,251] value[252,259]
        value: Ident[252,259] value="initial"
    rules[1]: QualifiedRule[260,313] block[272,313]
      prelude[0]: Ident[260,261] value="a"
      prelude[1]: Colon[261,262] value=":"
      prelude[2]: Ident[262,272] value="fullscreen"
      declarations[0]: Declaration[273,289] name="--webpack-light" name[273,288]
      declarations[1]: Declaration[290,312] name="--webpack-dark" name[290,304] value[305,312]
        value: Ident[305,312] value="initial"
  rules[3]: QualifiedRule[314,371] block[315,371]
    prelude: Ident[314,315] value="b"
    declarations: Declaration[316,370] name="color" name[316,321] value[322,370]
      value[0]: Function[322,346] name="var" name[322,325]
        value[0]: Ident[326,341] value="--webpack-light"
        value[1]: Comma[341,342] value=","
        value[2]: Ident[342,345] value="red"
      value[1]: Function[346,370] name="var" name[346,349]
        value[0]: Ident[350,364] value="--webpack-dark"
        value[1]: Comma[364,365] value=","
        value[2]: Ident[365,369] value="blue"
  rules[4]: QualifiedRule[371,425] block[384,425]
    prelude[0]: Colon[371,372] value=":"
    prelude[1]: Function[372,384] name="where" name[372,377]
      value[0]: Colon[378,379] value=":"
      value[1]: Ident[379,383] value="root"
    declarations[0]: Declaration[385,408] name="--webpack-light" name[385,400] value[401,408]
      value: Ident[401,408] value="initial"
    declarations[1]: Declaration[409,424] name="--webpack-dark" name[409,423]
```

## prints {"mode":"beautify"}: code

```
a:-webkit-full-screen {
  color-scheme: light dark;
  --webpack-light: initial;
  --webpack-dark: ;
}
a:fullscreen {
  color-scheme: light dark;
  --webpack-light: initial;
  --webpack-dark: ;
}
@media (prefers-color-scheme:dark) {
  a:-webkit-full-screen {
    --webpack-light: ;
    --webpack-dark: initial;
  }
  a:fullscreen {
    --webpack-light: ;
    --webpack-dark: initial;
  }
}
b {
  color: var(--webpack-light,red)var(--webpack-dark,blue);
}
:where(:root) {
  --webpack-light: initial;
  --webpack-dark: ;
}
```

## prints {"mode":"minify"}: code

```
a:-webkit-full-screen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}a:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:-webkit-full-screen{--webpack-light:;--webpack-dark:initial}a:fullscreen{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a:-webkit-full-screen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}a:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:-webkit-full-screen{--webpack-light:;--webpack-dark:initial}a:fullscreen{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a:-webkit-full-screen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}a:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:-webkit-full-screen{--webpack-light:;--webpack-dark:initial}a:fullscreen{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```
