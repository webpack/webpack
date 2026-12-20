## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="animation" name[2,11] value[12,13]
      value: Ident[12,13] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x}
```

## prints {"mode":"copy"}: code

```
a{animation:x}
```
