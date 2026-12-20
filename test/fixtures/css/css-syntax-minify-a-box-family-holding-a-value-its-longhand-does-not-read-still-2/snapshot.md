## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="inset" name[2,7] value[8,15]
      value: Ident[8,15] value="INITIAL"
```

## prints {"mode":"beautify"}: code

```
a {
  inset: initial;
}

```

## prints {"mode":"minify"}: code

```
a{inset:initial}
```

## prints {"mode":"minify","environment":{"browsers":["edge 18"]}}: code

```
a{top:initial;right:initial;bottom:initial;left:initial}
```

## prints {"mode":"copy"}: code

```
a{inset:INITIAL}
```
