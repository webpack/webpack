## tokenizes: tokens

```
delim[0,1] ident[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[4,15]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Delim[2,3] value="."
    prelude[3]: Ident[3,4] value="b"
    declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
      value: Ident[11,14] value="red"
```

## prints {"mode":"beautify"}: code

```
.a.b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a.b{color:red}
```

## prints {"mode":"copy"}: code

```
.a.b{color:red}
```
