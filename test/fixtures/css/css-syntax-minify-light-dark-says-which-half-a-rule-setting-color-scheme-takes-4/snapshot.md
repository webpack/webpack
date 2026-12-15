## tokenizes: tokens

```
ident[0,4] left-curly-bracket[4,5] ident[5,17] colon[17,18] ident[18,24] right-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] function[33,44|33,43] ident[44,47] comma[47,48] ident[48,52] right-parenthesis[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules[0]: QualifiedRule[0,25] block[4,25]
    prelude: Ident[0,4] value="html"
    declarations: Declaration[5,24] name="color-scheme" name[5,17] value[18,24]
      value: Ident[18,24] value="normal"
  rules[1]: QualifiedRule[25,54] block[26,54]
    prelude: Ident[25,26] value="a"
    declarations: Declaration[27,53] name="color" name[27,32] value[33,53]
      value: Function[33,53] name="light-dark" name[33,43]
        value[0]: Ident[44,47] value="red"
        value[1]: Comma[47,48] value=","
        value[2]: Ident[48,52] value="blue"
```

## prints {"mode":"beautify"}: code

```
html {
  color-scheme: normal;
}
a {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
html{color-scheme:normal}a{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
html{color-scheme:normal;--webpack-light:initial;--webpack-dark:}a{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
html{color-scheme:normal}a{color:light-dark(red,blue)}
```
