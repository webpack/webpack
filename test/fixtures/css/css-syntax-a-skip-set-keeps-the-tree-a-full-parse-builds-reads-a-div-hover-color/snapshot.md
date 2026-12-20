## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,22] block[11,22]
      prelude[0]: Ident[2,5] value="div"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Ident[6,11] value="hover"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  div:hover {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{div:hover{color:red}}
```

## prints {"mode":"copy"}: code

```
a{div:hover{color:red}}
```
