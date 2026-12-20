## tokenizes: tokens

```
ident[0,4] left-curly-bracket[4,5] ident[5,17] colon[17,18] function[18,22|18,21] ident[22,25] right-parenthesis[25,26] right-curly-bracket[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] function[35,46|35,45] ident[46,49] comma[49,50] ident[50,54] right-parenthesis[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules[0]: QualifiedRule[0,27] block[4,27]
    prelude: Ident[0,4] value="html"
    declarations: Declaration[5,26] name="color-scheme" name[5,17] value[18,26]
      value: Function[18,26] name="var" name[18,21]
        value: Ident[22,25] value="--x"
  rules[1]: QualifiedRule[27,56] block[28,56]
    prelude: Ident[27,28] value="a"
    declarations: Declaration[29,55] name="color" name[29,34] value[35,55]
      value: Function[35,55] name="light-dark" name[35,45]
        value[0]: Ident[46,49] value="red"
        value[1]: Comma[49,50] value=","
        value[2]: Ident[50,54] value="blue"
```

## prints {"mode":"beautify"}: code

```
html {
  color-scheme: var(--x);
}
a {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
html{color-scheme:var(--x)}a{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
html{color-scheme:var(--x)}a{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
html{color-scheme:var(--x)}a{color:light-dark(red,blue)}
```
