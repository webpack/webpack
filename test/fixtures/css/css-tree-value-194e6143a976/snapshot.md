## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] number[5,8]integer number[8,13]number right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value[0]: Ident[4,5] value="u"
      value[1]: Number[5,8] value=12 integer value[5,8]
      value[2]: Number[8,13] value=-0.0003 value[8,13]
```

## prints {"mode":"beautify"}: code

```
a {
  p: u+12-3e-4;
}

```

## prints {"mode":"minify"}: code

```
a{p:u 12-3e-4}
```

## prints {"mode":"copy"}: code

```
a{p:u+12-3e-4}
```
