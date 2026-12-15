## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,12] left-curly-bracket[12,13] ident[13,25] colon[25,26] ident[26,31] whitespace[31,32] ident[32,36] right-curly-bracket[36,37] ident[37,38] colon[38,39] ident[39,58] left-curly-bracket[58,59] ident[59,71] colon[71,72] ident[72,77] whitespace[77,78] ident[78,82] right-curly-bracket[82,83] ident[83,84] left-curly-bracket[84,85] ident[85,90] colon[90,91] function[91,102|91,101] ident[102,105] comma[105,106] ident[106,110] right-parenthesis[110,111] right-curly-bracket[111,112] end=112
```

## parses: tree

```
Stylesheet[0,112]
  rules[0]: QualifiedRule[0,37] block[12,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,12] value="fullscreen"
    declarations: Declaration[13,36] name="color-scheme" name[13,25] value[26,36]
      value[0]: Ident[26,31] value="light"
      value[1]: Whitespace[31,32] value=" "
      value[2]: Ident[32,36] value="dark"
  rules[1]: QualifiedRule[37,83] block[58,83]
    prelude[0]: Ident[37,38] value="a"
    prelude[1]: Colon[38,39] value=":"
    prelude[2]: Ident[39,58] value="-webkit-full-screen"
    declarations: Declaration[59,82] name="color-scheme" name[59,71] value[72,82]
      value[0]: Ident[72,77] value="light"
      value[1]: Whitespace[77,78] value=" "
      value[2]: Ident[78,82] value="dark"
  rules[2]: QualifiedRule[83,112] block[84,112]
    prelude: Ident[83,84] value="b"
    declarations: Declaration[85,111] name="color" name[85,90] value[91,111]
      value: Function[91,111] name="light-dark" name[91,101]
        value[0]: Ident[102,105] value="red"
        value[1]: Comma[105,106] value=","
        value[2]: Ident[106,110] value="blue"
```

## prints {"mode":"beautify"}: code

```
a:fullscreen {
  color-scheme: light dark;
}
a:-webkit-full-screen {
  color-scheme: light dark;
}
b {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a:fullscreen{color-scheme:light dark}a:-webkit-full-screen{color-scheme:light dark}b{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 17"]}}: code

```
a:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:fullscreen{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a:fullscreen{color-scheme:light dark}a:-webkit-full-screen{color-scheme:light dark}b{color:light-dark(red,blue)}
```
