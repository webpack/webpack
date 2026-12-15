## tokenizes: tokens

```
ident[0,2] comma[2,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] ident[10,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[3,14]
    prelude[0]: Ident[0,2] value="h1"
    prelude[1]: Comma[2,3] value=","
    declarations: Declaration[4,13] name="color" name[4,9] value[10,13]
      value: Ident[10,13] value="red"
```

## prints {"mode":"beautify"}: code

```
h1, {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
,h1{color:red}
```

## prints {"mode":"copy"}: code

```
h1,{color:red}
```
