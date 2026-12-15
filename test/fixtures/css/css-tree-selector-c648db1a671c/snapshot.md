## tokenizes: tokens

```
colon[0,1] ident[1,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[10,21]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,10] value="test-test"
    declarations: Declaration[11,20] name="color" name[11,16] value[17,20]
      value: Ident[17,20] value="red"
```

## prints {"mode":"beautify"}: code

```
:test-test {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:test-test{color:red}
```

## prints {"mode":"copy"}: code

```
:test-test{color:red}
```
