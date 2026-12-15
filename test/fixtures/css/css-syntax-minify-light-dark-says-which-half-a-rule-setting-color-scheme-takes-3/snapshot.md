## tokenizes: tokens

```
ident[0,4] left-curly-bracket[4,5] ident[5,17] colon[17,18] ident[18,22] whitespace[22,23] ident[23,27] right-curly-bracket[27,28] ident[28,29] left-curly-bracket[29,30] ident[30,35] colon[35,36] function[36,47|36,46] ident[47,50] comma[50,51] ident[51,55] right-parenthesis[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: QualifiedRule[0,28] block[4,28]
    prelude: Ident[0,4] value="html"
    declarations: Declaration[5,27] name="color-scheme" name[5,17] value[18,27]
      value[0]: Ident[18,22] value="only"
      value[1]: Whitespace[22,23] value=" "
      value[2]: Ident[23,27] value="dark"
  rules[1]: QualifiedRule[28,57] block[29,57]
    prelude: Ident[28,29] value="a"
    declarations: Declaration[30,56] name="color" name[30,35] value[36,56]
      value: Function[36,56] name="light-dark" name[36,46]
        value[0]: Ident[47,50] value="red"
        value[1]: Comma[50,51] value=","
        value[2]: Ident[51,55] value="blue"
```

## prints {"mode":"beautify"}: code

```
html {
  color-scheme: only dark;
}
a {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
html{color-scheme:only dark}a{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
html{color-scheme:only dark;--webpack-light:;--webpack-dark:initial}a{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
html{color-scheme:only dark}a{color:light-dark(red,blue)}
```
