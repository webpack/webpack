## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer semicolon[10,11] ident[11,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] whitespace[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="x"
    declarations[0]: Declaration[2,10] name="margin" name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[11,20] name="padding" name[11,18] value[19,20]
      value: Number[19,20] value=0 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
x {
  margin: 0;
  padding: 0;
}

```

## prints {"mode":"minify"}: code

```
x{margin:0;padding:0}
```

## prints {"mode":"copy"}: code

```
x{margin:0;padding:0}

```
