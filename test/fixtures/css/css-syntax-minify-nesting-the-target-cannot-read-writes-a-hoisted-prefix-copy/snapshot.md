## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] ident[4,14] left-curly-bracket[14,15] ident[15,27] colon[27,28] ident[28,33] whitespace[33,34] ident[34,38] right-curly-bracket[38,39] right-curly-bracket[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,47] colon[47,48] function[48,59|48,58] ident[59,62] comma[62,63] ident[63,67] right-parenthesis[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,39] block[14,39]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,14] value="fullscreen"
      declarations: Declaration[15,38] name="color-scheme" name[15,27] value[28,38]
        value[0]: Ident[28,33] value="light"
        value[1]: Whitespace[33,34] value=" "
        value[2]: Ident[34,38] value="dark"
  rules[1]: QualifiedRule[40,69] block[41,69]
    prelude: Ident[40,41] value="b"
    declarations: Declaration[42,68] name="color" name[42,47] value[48,68]
      value: Function[48,68] name="light-dark" name[48,58]
        value[0]: Ident[59,62] value="red"
        value[1]: Comma[62,63] value=","
        value[2]: Ident[63,67] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  &:fullscreen {
    color-scheme: light dark;
  }
}
b {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{&:fullscreen{color-scheme:light dark}}b{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a:-webkit-full-screen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}a:fullscreen{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){a:-webkit-full-screen{--webpack-light:;--webpack-dark:initial}a:fullscreen{--webpack-light:;--webpack-dark:initial}}b{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a{&:fullscreen{color-scheme:light dark}}b{color:light-dark(red,blue)}
```
