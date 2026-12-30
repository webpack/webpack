## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,9] left-curly-bracket[9,10] ident[10,22] colon[22,23] ident[23,28] whitespace[28,29] ident[29,33] right-curly-bracket[33,34] delim[34,35] whitespace[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,50] colon[50,51] ident[51,56] whitespace[56,57] ident[57,61] right-curly-bracket[61,62] right-curly-bracket[62,63] ident[63,64] left-curly-bracket[64,65] ident[65,70] colon[70,71] function[71,82|71,81] ident[82,85] comma[85,86] ident[86,90] right-parenthesis[90,91] right-curly-bracket[91,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules[0]: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,34] block[9,34]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,9] value="hover"
      declarations: Declaration[10,33] name="color-scheme" name[10,22] value[23,33]
        value[0]: Ident[23,28] value="light"
        value[1]: Whitespace[28,29] value=" "
        value[2]: Ident[29,33] value="dark"
    rules[1]: QualifiedRule[34,62] block[37,62]
      prelude[0]: Delim[34,35] value="&"
      prelude[1]: Whitespace[35,36] value=" "
      prelude[2]: Ident[36,37] value="i"
      declarations: Declaration[38,61] name="color-scheme" name[38,50] value[51,61]
        value[0]: Ident[51,56] value="light"
        value[1]: Whitespace[56,57] value=" "
        value[2]: Ident[57,61] value="dark"
  rules[1]: QualifiedRule[63,92] block[64,92]
    prelude: Ident[63,64] value="b"
    declarations: Declaration[65,91] name="color" name[65,70] value[71,91]
      value: Function[71,91] name="light-dark" name[71,81]
        value[0]: Ident[82,85] value="red"
        value[1]: Comma[85,86] value=","
        value[2]: Ident[86,90] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  &:hover {
    color-scheme: light dark;
  }
  & i {
    color-scheme: light dark;
  }
}
b {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{&:hover{color-scheme:light dark}& i{color-scheme:light dark}}b{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a i,a:hover{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:hover{--webpack-light:;--webpack-dark:initial}}@media (prefers-color-scheme:dark){a i{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a{&:hover{color-scheme:light dark}& i{color-scheme:light dark}}b{color:light-dark(red,blue)}
```
