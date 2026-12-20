## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="clip-path" name[2,11] value[12,19]
      value: Function[12,19] name="inset" name[12,17]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: inset();
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:inset()}
```

## prints {"mode":"copy"}: code

```
a{clip-path:inset()}
```
