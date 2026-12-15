## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,14] left-curly-bracket[14,15] ident[15,27] colon[27,28] ident[28,33] whitespace[33,34] ident[34,38] right-curly-bracket[38,39] delim[39,40] colon[40,41] ident[41,46] left-curly-bracket[46,47] ident[47,59] colon[59,60] ident[60,65] whitespace[65,66] ident[66,70] right-curly-bracket[70,71] right-curly-bracket[71,72] ident[72,73] left-curly-bracket[73,74] ident[74,79] colon[79,80] function[80,91|80,90] ident[91,94] comma[94,95] ident[95,99] right-parenthesis[99,100] right-curly-bracket[100,101] end=101
```

## parses: tree

```
Stylesheet[0,101]
  rules[0]: QualifiedRule[0,72] block[1,72]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,39] block[14,39]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,14] value="fullscreen"
      declarations: Declaration[15,38] name="color-scheme" name[15,27] value[28,38]
        value[0]: Ident[28,33] value="light"
        value[1]: Whitespace[33,34] value=" "
        value[2]: Ident[34,38] value="dark"
    rules[1]: QualifiedRule[39,71] block[46,71]
      prelude[0]: Delim[39,40] value="&"
      prelude[1]: Colon[40,41] value=":"
      prelude[2]: Ident[41,46] value="hover"
      declarations: Declaration[47,70] name="color-scheme" name[47,59] value[60,70]
        value[0]: Ident[60,65] value="light"
        value[1]: Whitespace[65,66] value=" "
        value[2]: Ident[66,70] value="dark"
  rules[1]: QualifiedRule[72,101] block[73,101]
    prelude: Ident[72,73] value="b"
    declarations: Declaration[74,100] name="color" name[74,79] value[80,100]
      value: Function[80,100] name="light-dark" name[80,90]
        value[0]: Ident[91,94] value="red"
        value[1]: Comma[94,95] value=","
        value[2]: Ident[95,99] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  &:fullscreen {
    color-scheme: light dark;
  }
  &:hover {
    color-scheme: light dark;
  }
}
b {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{&:fullscreen{color-scheme:light dark}&:hover{color-scheme:light dark}}b{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["safari 15"]}}: code

```
a:-webkit-full-screen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}a:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:-webkit-full-screen{--webpack-light:;--webpack-dark:initial}a:fullscreen{--webpack-light:;--webpack-dark:initial}}a:hover{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:hover{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a{&:fullscreen{color-scheme:light dark}&:hover{color-scheme:light dark}}b{color:light-dark(red,blue)}
```
