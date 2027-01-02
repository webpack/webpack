## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] ident[18,23] semicolon[23,24] whitespace[24,25] ident[25,37] colon[37,38] whitespace[38,39] ident[39,43] semicolon[43,44] whitespace[44,45] ident[45,50] colon[50,51] whitespace[51,52] function[52,63|52,62] ident[63,68] comma[68,69] whitespace[69,70] ident[70,75] right-parenthesis[75,76] whitespace[76,77] right-curly-bracket[77,78] whitespace[78,79] ident[79,80] whitespace[80,81] left-curly-bracket[81,82] whitespace[82,83] ident[83,95] colon[95,96] whitespace[96,97] ident[97,101] semicolon[101,102] whitespace[102,103] ident[103,115] colon[115,116] whitespace[116,117] ident[117,122] whitespace[122,123] ident[123,127] semicolon[127,128] whitespace[128,129] ident[129,134] colon[134,135] whitespace[135,136] function[136,147|136,146] ident[147,152] comma[152,153] whitespace[153,154] ident[154,159] right-parenthesis[159,160] whitespace[160,161] right-curly-bracket[161,162] whitespace[162,163] end=163
```

## parses: tree

```
Stylesheet[0,163]
  rules[0]: QualifiedRule[0,78] block[2,78]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,23] name="color-scheme" name[4,16] value[18,23]
      value: Ident[18,23] value="light"
    declarations[1]: Declaration[25,43] name="color-scheme" name[25,37] value[39,43]
      value: Ident[39,43] value="dark"
    declarations[2]: Declaration[45,77] name="color" name[45,50] value[52,76]
      value: Function[52,76] name="light-dark" name[52,62]
        value[0]: Ident[63,68] value="white"
        value[1]: Comma[68,69] value=","
        value[2]: Whitespace[69,70] value=" "
        value[3]: Ident[70,75] value="black"
  rules[1]: QualifiedRule[79,162] block[81,162]
    prelude[0]: Ident[79,80] value="b"
    prelude[1]: Whitespace[80,81] value=" "
    declarations[0]: Declaration[83,101] name="color-scheme" name[83,95] value[97,101]
      value: Ident[97,101] value="dark"
    declarations[1]: Declaration[103,127] name="color-scheme" name[103,115] value[117,127]
      value[0]: Ident[117,122] value="light"
      value[1]: Whitespace[122,123] value=" "
      value[2]: Ident[123,127] value="dark"
    declarations[2]: Declaration[129,161] name="color" name[129,134] value[136,160]
      value: Function[136,160] name="light-dark" name[136,146]
        value[0]: Ident[147,152] value="white"
        value[1]: Comma[152,153] value=","
        value[2]: Whitespace[153,154] value=" "
        value[3]: Ident[154,159] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  color-scheme: light;
  color-scheme: dark;
  color: light-dark(white, black);
}
b {
  color-scheme: dark;
  color-scheme: light dark;
  color: light-dark(white, black);
}

```

## prints {"mode":"minify"}: code

```
a{color-scheme:light;color-scheme:dark;color:light-dark(#fff,#000)}b{color-scheme:dark;color-scheme:light dark;color:light-dark(#fff,#000)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color-scheme:dark;color:var(--webpack-light,#fff)var(--webpack-dark,#000);--webpack-light:;--webpack-dark:initial}b{color-scheme:dark;color-scheme:light dark;color:var(--webpack-light,#fff)var(--webpack-dark,#000);--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){b{--webpack-light:;--webpack-dark:initial}}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a { color-scheme: light; color-scheme: dark; color: light-dark(white, black) }
b { color-scheme: dark; color-scheme: light dark; color: light-dark(white, black) }

```
