## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,4] colon[4,5] ident[5,7] semicolon[7,8] ident[8,10] colon[10,11] ident[11,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="p0" name[2,4] value[5,7]
      value: Ident[5,7] value="v0"
    declarations[1]: Declaration[8,13] name="p1" name[8,10] value[11,13]
      value: Ident[11,13] value="v1"
```

## prints {"mode":"beautify"}: code

```
a {
  p0: v0;
  p1: v1;
}

```

## prints {"mode":"minify"}: code

```
a{p0:v0;p1:v1}
```

## prints {"mode":"copy"}: code

```
a{p0:v0;p1:v1}
```
