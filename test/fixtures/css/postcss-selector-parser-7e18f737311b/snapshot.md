## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] ident[10,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[3,14]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value="\n"
    prelude[2]: Ident[2,3] value="b"
    declarations: Declaration[4,13] name="color" name[4,9] value[10,13]
      value: Ident[10,13] value="red"
```

## prints {"mode":"beautify"}: code

```
a b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a b{color:red}
```

## prints {"mode":"copy"}: code

```
a
b{color:red}
```
