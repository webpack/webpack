## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] right-square-bracket[6,7] left-curly-bracket[7,8] delim[8,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[7,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: SimpleBlock[1,7] value="["
      value: Ident[2,6] value="href"
    rules: QualifiedRule[8,22] block[11,22]
      prelude[0]: Delim[8,9] value="&"
      prelude[1]: Whitespace[9,10] value=" "
      prelude[2]: Ident[10,11] value="b"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
a[href] {
  & b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a[href]{& b{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a[href] b{color:red}
```

## prints {"mode":"copy"}: code

```
a[href]{& b{color:red}}
```
