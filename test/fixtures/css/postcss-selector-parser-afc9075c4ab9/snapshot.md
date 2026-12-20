## tokenizes: tokens

```
whitespace[0,2] colon[2,3] colon[3,4] ident[4,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[2,20] block[9,20]
    prelude[0]: Colon[2,3] value=":"
    prelude[1]: Colon[3,4] value=":"
    prelude[2]: Ident[4,9] value="after"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
::after {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:after{color:red}
```

## prints {"mode":"copy"}: code

```
  ::after{color:red}
```
