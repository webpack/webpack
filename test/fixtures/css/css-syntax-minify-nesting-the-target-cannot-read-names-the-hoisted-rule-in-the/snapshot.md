## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,9] left-curly-bracket[9,10] ident[10,22] colon[22,23] ident[23,28] whitespace[28,29] ident[29,33] right-curly-bracket[33,34] right-curly-bracket[34,35] ident[35,36] left-curly-bracket[36,37] ident[37,42] colon[42,43] function[43,54|43,53] ident[54,57] comma[57,58] ident[58,62] right-parenthesis[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules[0]: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,34] block[9,34]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,9] value="hover"
      declarations: Declaration[10,33] name="color-scheme" name[10,22] value[23,33]
        value[0]: Ident[23,28] value="light"
        value[1]: Whitespace[28,29] value=" "
        value[2]: Ident[29,33] value="dark"
  rules[1]: QualifiedRule[35,64] block[36,64]
    prelude: Ident[35,36] value="b"
    declarations: Declaration[37,63] name="color" name[37,42] value[43,63]
      value: Function[43,63] name="light-dark" name[43,53]
        value[0]: Ident[54,57] value="red"
        value[1]: Comma[57,58] value=","
        value[2]: Ident[58,62] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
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
a{&:hover{color-scheme:light dark}}b{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a:hover{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:hover{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a{&:hover{color-scheme:light dark}}b{color:light-dark(red,blue)}
```
