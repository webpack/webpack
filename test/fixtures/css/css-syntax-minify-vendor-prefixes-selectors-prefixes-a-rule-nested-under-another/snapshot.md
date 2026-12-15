## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] colon[3,4] colon[4,5] ident[5,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,27] block[16,27]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Colon[4,5] value=":"
      prelude[3]: Ident[5,16] value="placeholder"
      declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  &::placeholder {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{&::placeholder{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{&::-webkit-input-placeholder{color:red}&::placeholder{color:red}}
```

## prints {"mode":"copy"}: code

```
a{&::placeholder{color:red}}
```
