## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,21] left-curly-bracket[21,22] ident[22,34] colon[34,35] ident[35,40] whitespace[40,41] ident[41,45] semicolon[45,46] ident[46,61] colon[61,62] ident[62,69] semicolon[69,70] ident[70,84] colon[84,85] right-curly-bracket[85,86] ident[86,87] colon[87,88] ident[88,98] left-curly-bracket[98,99] ident[99,111] colon[111,112] ident[112,117] whitespace[117,118] ident[118,122] semicolon[122,123] ident[123,138] colon[138,139] ident[139,146] semicolon[146,147] ident[147,161] colon[161,162] right-curly-bracket[162,163] at-keyword[163,169|164,169] whitespace[169,170] left-parenthesis[170,171] ident[171,191] colon[191,192] ident[192,196] right-parenthesis[196,197] left-curly-bracket[197,198] ident[198,199] colon[199,200] ident[200,219] left-curly-bracket[219,220] ident[220,235] colon[235,236] semicolon[236,237] ident[237,251] colon[251,252] ident[252,259] right-curly-bracket[259,260] ident[260,261] colon[261,262] ident[262,272] left-curly-bracket[272,273] ident[273,288] colon[288,289] semicolon[289,290] ident[290,304] colon[304,305] ident[305,312] right-curly-bracket[312,313] right-curly-bracket[313,314] ident[314,315] colon[315,316] ident[316,321] left-curly-bracket[321,322] ident[322,334] colon[334,335] ident[335,340] whitespace[340,341] ident[341,345] semicolon[345,346] ident[346,361] colon[361,362] ident[362,369] semicolon[369,370] ident[370,384] colon[384,385] right-curly-bracket[385,386] at-keyword[386,392|387,392] whitespace[392,393] left-parenthesis[393,394] ident[394,414] colon[414,415] ident[415,419] right-parenthesis[419,420] left-curly-bracket[420,421] ident[421,422] colon[422,423] ident[423,428] left-curly-bracket[428,429] ident[429,444] colon[444,445] semicolon[445,446] ident[446,460] colon[460,461] ident[461,468] right-curly-bracket[468,469] right-curly-bracket[469,470] ident[470,471] left-curly-bracket[471,472] ident[472,477] colon[477,478] function[478,482|478,481] ident[482,497] comma[497,498] ident[498,501] right-parenthesis[501,502] function[502,506|502,505] ident[506,520] comma[520,521] ident[521,525] right-parenthesis[525,526] right-curly-bracket[526,527] colon[527,528] function[528,534|528,533] colon[534,535] ident[535,539] right-parenthesis[539,540] left-curly-bracket[540,541] ident[541,556] colon[556,557] ident[557,564] semicolon[564,565] ident[565,579] colon[579,580] right-curly-bracket[580,581] end=581
```

## parses: tree

```
Stylesheet[0,581]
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
  rules[3]: QualifiedRule[314,386] block[321,386]
    prelude[0]: Ident[314,315] value="a"
    prelude[1]: Colon[315,316] value=":"
    prelude[2]: Ident[316,321] value="hover"
    declarations[0]: Declaration[322,345] name="color-scheme" name[322,334] value[335,345]
      value[0]: Ident[335,340] value="light"
      value[1]: Whitespace[340,341] value=" "
      value[2]: Ident[341,345] value="dark"
    declarations[1]: Declaration[346,369] name="--webpack-light" name[346,361] value[362,369]
      value: Ident[362,369] value="initial"
    declarations[2]: Declaration[370,385] name="--webpack-dark" name[370,384]
  rules[4]: AtRule[386,470] name="media" name[387,392] block[420,470]
    prelude[0]: Whitespace[392,393] value=" "
    prelude[1]: SimpleBlock[393,420] value="("
      value[0]: Ident[394,414] value="prefers-color-scheme"
      value[1]: Colon[414,415] value=":"
      value[2]: Ident[415,419] value="dark"
    rules: QualifiedRule[421,469] block[428,469]
      prelude[0]: Ident[421,422] value="a"
      prelude[1]: Colon[422,423] value=":"
      prelude[2]: Ident[423,428] value="hover"
      declarations[0]: Declaration[429,445] name="--webpack-light" name[429,444]
      declarations[1]: Declaration[446,468] name="--webpack-dark" name[446,460] value[461,468]
        value: Ident[461,468] value="initial"
  rules[5]: QualifiedRule[470,527] block[471,527]
    prelude: Ident[470,471] value="b"
    declarations: Declaration[472,526] name="color" name[472,477] value[478,526]
      value[0]: Function[478,502] name="var" name[478,481]
        value[0]: Ident[482,497] value="--webpack-light"
        value[1]: Comma[497,498] value=","
        value[2]: Ident[498,501] value="red"
      value[1]: Function[502,526] name="var" name[502,505]
        value[0]: Ident[506,520] value="--webpack-dark"
        value[1]: Comma[520,521] value=","
        value[2]: Ident[521,525] value="blue"
  rules[6]: QualifiedRule[527,581] block[540,581]
    prelude[0]: Colon[527,528] value=":"
    prelude[1]: Function[528,540] name="where" name[528,533]
      value[0]: Colon[534,535] value=":"
      value[1]: Ident[535,539] value="root"
    declarations[0]: Declaration[541,564] name="--webpack-light" name[541,556] value[557,564]
      value: Ident[557,564] value="initial"
    declarations[1]: Declaration[565,580] name="--webpack-dark" name[565,579]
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
a:hover {
  color-scheme: light dark;
  --webpack-light: initial;
  --webpack-dark: ;
}
@media (prefers-color-scheme:dark) {
  a:hover {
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
a:-webkit-full-screen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}a:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:-webkit-full-screen{--webpack-light:;--webpack-dark:initial}a:fullscreen{--webpack-light:;--webpack-dark:initial}}a:hover{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:hover{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a:-webkit-full-screen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}a:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:-webkit-full-screen{--webpack-light:;--webpack-dark:initial}a:fullscreen{--webpack-light:;--webpack-dark:initial}}a:hover{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:hover{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a:-webkit-full-screen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}a:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:-webkit-full-screen{--webpack-light:;--webpack-dark:initial}a:fullscreen{--webpack-light:;--webpack-dark:initial}}a:hover{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:hover{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```
