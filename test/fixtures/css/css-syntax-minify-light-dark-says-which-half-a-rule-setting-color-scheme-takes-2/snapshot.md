## tokenizes: tokens

```
ident[0,4] left-curly-bracket[4,5] ident[5,17] colon[17,18] ident[18,22] right-curly-bracket[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] function[31,42|31,41] ident[42,45] comma[45,46] ident[46,50] right-parenthesis[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: QualifiedRule[0,23] block[4,23]
    prelude: Ident[0,4] value="html"
    declarations: Declaration[5,22] name="color-scheme" name[5,17] value[18,22]
      value: Ident[18,22] value="dark"
  rules[1]: QualifiedRule[23,52] block[24,52]
    prelude: Ident[23,24] value="a"
    declarations: Declaration[25,51] name="color" name[25,30] value[31,51]
      value: Function[31,51] name="light-dark" name[31,41]
        value[0]: Ident[42,45] value="red"
        value[1]: Comma[45,46] value=","
        value[2]: Ident[46,50] value="blue"
```

## prints {"mode":"beautify"}: code

```
html {
  color-scheme: dark;
}
a {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
html{color-scheme:dark}a{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
html{color-scheme:dark;--webpack-light:;--webpack-dark:initial}a{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
html{color-scheme:dark}a{color:light-dark(red,blue)}
```
