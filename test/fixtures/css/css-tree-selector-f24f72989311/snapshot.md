## tokenizes: tokens

```
ident[0,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude: Ident[0,7] value="-x-test"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
-x-test {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
-x-test{color:red}
```

## prints {"mode":"copy"}: code

```
-x-test{color:red}
```
