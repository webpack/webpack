## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] comment[14,18|16,16|14,16]/* ident[18,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="font-weight" name[2,13] value[18,22]
      value: Ident[18,22] value="bold"
```

## prints {"mode":"beautify"}: code

```
a {
  font-weight:/**/ bold;
}

```

## prints {"mode":"minify"}: code

```
a{font-weight:700}
```

## prints {"mode":"copy"}: code

```
a{font-weight:/**/bold}
```
