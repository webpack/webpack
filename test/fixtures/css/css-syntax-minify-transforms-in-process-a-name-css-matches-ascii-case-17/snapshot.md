## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] ident[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[7,12]
    prelude[0]: Ident[0,1] value="A"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,7] value="HOVER"
    declarations: Declaration[8,11] name="b" name[8,9] value[10,11]
      value: Ident[10,11] value="c"
```

## prints {"mode":"beautify"}: code

```
A:hover {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
A:hover{b:c}
```

## prints {"mode":"copy"}: code

```
A:HOVER{b:c}
```
