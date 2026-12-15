## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,19|8,18] ident[19,22] comma[22,23] ident[23,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="color" name[2,7] value[8,28]
      value: Function[8,28] name="light-dark" name[8,18]
        value[0]: Ident[19,22] value="red"
        value[1]: Comma[22,23] value=","
        value[2]: Ident[23,27] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: light-dark(red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 88"]}}: code

```
a{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 122"]}}: code

```
a{color:var(--webpack-light,red)var(--webpack-dark,blue)}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 123"]}}: code

```
a{color:light-dark(red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 87"]}}: code

```
a{color:light-dark(red,blue)}
```

## prints {"mode":"copy"}: code

```
a{color:light-dark(red,blue)}
```
