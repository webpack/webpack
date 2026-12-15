## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="--x" name[2,8] value[9,14]
      value: Ident[9,14] value="WHITE"
```

## prints {"mode":"beautify"}: code

```
a {
  \2d -x: WHITE;
}

```

## prints {"mode":"minify"}: code

```
a{--x:WHITE}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{--x:WHITE}
```

## prints {"mode":"copy"}: code

```
a{\2d -x:WHITE}
```
