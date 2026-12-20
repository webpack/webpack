## tokenizes: tokens

```
ident[0,4] left-curly-bracket[4,5] ident[5,17] colon[17,18] ident[18,23] whitespace[23,24] ident[24,28] right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] function[37,48|37,47] ident[48,51] comma[51,52] ident[52,56] right-parenthesis[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules[0]: QualifiedRule[0,29] block[4,29]
    prelude: Ident[0,4] value="html"
    declarations: Declaration[5,28] name="color-scheme" name[5,17] value[18,28]
      value[0]: Ident[18,23] value="light"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,28] value="dark"
  rules[1]: QualifiedRule[29,58] block[30,58]
    prelude: Ident[29,30] value="a"
    declarations: Declaration[31,57] name="color" name[31,36] value[37,57]
      value: Function[37,57] name="light-dark" name[37,47]
        value[0]: Ident[48,51] value="red"
        value[1]: Comma[51,52] value=","
        value[2]: Ident[52,56] value="blue"
```

## prints {"mode":"beautify"}: code

```
html {
  color-scheme: light dark;
}
a {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
html{color-scheme:light dark}a{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
html{color-scheme:light dark;--webpack-light:initial;--webpack-dark:}@media (prefers-color-scheme:dark){html{--webpack-light:;--webpack-dark:initial}}a{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
html{color-scheme:light dark}a{color:light-dark(red,blue)}
```
