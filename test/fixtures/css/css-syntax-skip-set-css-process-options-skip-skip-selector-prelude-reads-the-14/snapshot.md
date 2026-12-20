## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,16] block[5,16]
      prelude[0]: Ident[2,3] value="b"
      prelude[1]: Colon[3,4] value=":"
      prelude[2]: Ident[4,5] value="c"
      declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
        value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  b:c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b:c{color:red}}
```

## prints {"mode":"copy"}: code

```
a{b:c{color:red}}
```
