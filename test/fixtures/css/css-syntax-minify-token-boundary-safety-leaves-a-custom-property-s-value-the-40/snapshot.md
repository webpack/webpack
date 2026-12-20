## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,19|8,18] ident[19,22] comma[22,23] ident[23,27] right-parenthesis[27,28] semicolon[28,29] ident[29,32] colon[32,33] function[33,35|33,34] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,28] name="color" name[2,7] value[8,28]
      value: Function[8,28] name="light-dark" name[8,18]
        value[0]: Ident[19,22] value="red"
        value[1]: Comma[22,23] value=","
        value[2]: Ident[23,27] value="blue"
    declarations[1]: Declaration[29,35] name="--x" name[29,32] value[33,35]
      value: Function[33,35] name="f" name[33,34]
```

## prints {"mode":"beautify"}: code

```
a {
  color: light-dark(red, blue);
  --x: f();
}

```

## prints {"mode":"minify"}: code

```
a{color:light-dark(red,blue);--x:f(
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:var(--webpack-light,red)var(--webpack-dark,blue);--x:f()}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
a{color:light-dark(red,blue);--x:f(
```
