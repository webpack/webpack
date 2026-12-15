## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] ident[9,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="border" name[2,8] value[9,13]
      value: Ident[9,13] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  border: none;
}

```

## prints {"mode":"minify"}: code

```
a{border:none}
```

## prints {"mode":"copy"}: code

```
a{border:none}
```
