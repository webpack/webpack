## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="font-smooth" name[2,13] value[14,20]
      value: Ident[14,20] value="always"
```

## prints {"mode":"beautify"}: code

```
a {
  font-smooth: always;
}

```

## prints {"mode":"minify"}: code

```
a{font-smooth:always}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40","firefox 40","safari 9"]}}: code

```
a{font-smooth:always}
```

## prints {"mode":"copy"}: code

```
a{font-smooth:always}
```
