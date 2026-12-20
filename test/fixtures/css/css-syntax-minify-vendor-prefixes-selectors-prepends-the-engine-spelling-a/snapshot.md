## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,13] value="placeholder"
    declarations: Declaration[14,23] name="color" name[14,19] value[20,23]
      value: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
::placeholder {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
::-webkit-input-placeholder{color:red}::placeholder{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
::placeholder{color:red}
```

## prints {"mode":"copy"}: code

```
::placeholder{color:red}
```
