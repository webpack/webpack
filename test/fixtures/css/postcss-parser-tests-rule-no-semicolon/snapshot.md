## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,13] right-curly-bracket[13,14] whitespace[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="color" name[2,7] value[8,13]
      value: Ident[8,13] value="black"
```

## prints {"mode":"beautify"}: code

```
a {
  color: black;
}

```

## prints {"mode":"minify"}: code

```
a{color:#000}
```

## prints {"mode":"copy"}: code

```
a{color:black}

```
