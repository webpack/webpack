## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,19|8,18] ident[19,22] right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="color" name[2,7] value[8,23]
      value: Function[8,23] name="light-dark" name[8,18]
        value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: light-dark(red);
}

```

## prints {"mode":"minify"}: code

```
a{color:light-dark(red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:light-dark(red)}
```

## prints {"mode":"copy"}: code

```
a{color:light-dark(red)}
```
