## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] function[9,20|9,19] hash[20,24|21,24]# comma[24,25] hash[25,29|26,29] right-parenthesis[29,30] right-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,46] colon[46,47] ident[47,52] whitespace[52,53] ident[53,57] semicolon[57,58] ident[58,73] colon[73,74] ident[74,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
  rules[0]: QualifiedRule[0,31] block[2,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,30] name="color" name[3,8] value[9,30]
      value: Function[9,30] name="light-dark" name[9,19]
        value[0]: Hash[20,24] value="fff" id name[21,24]
        value[1]: Comma[24,25] value=","
        value[2]: Hash[25,29] value="000" name[26,29]
  rules[1]: QualifiedRule[31,78] block[33,78]
    prelude[0]: Delim[31,32] value="."
    prelude[1]: Ident[32,33] value="b"
    declarations[0]: Declaration[34,57] name="color-scheme" name[34,46] value[47,57]
      value[0]: Ident[47,52] value="light"
      value[1]: Whitespace[52,53] value=" "
      value[2]: Ident[53,57] value="dark"
    declarations[1]: Declaration[58,77] name="--webpack-light" name[58,73] value[74,77]
      value: Ident[74,77] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: light-dark(#fff, #000);
}
.b {
  color-scheme: light dark;
  --webpack-light: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:light-dark(#fff,#000)}.b{color-scheme:light dark;--webpack-light:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
.a{color:var(--webpack-light,#fff)var(--webpack-dark,#000)}.b{color-scheme:light dark;--webpack-light:red;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){.b{--webpack-light:;--webpack-dark:initial}}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
.a{color:light-dark(#fff,#000)}.b{color-scheme:light dark;--webpack-light:red}
```
