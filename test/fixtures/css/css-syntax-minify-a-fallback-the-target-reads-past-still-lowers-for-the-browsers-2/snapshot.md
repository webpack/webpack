## tokenizes: tokens

```
ident[0,1] comma[1,2] ident[2,3] left-curly-bracket[3,4] delim[4,5] ident[5,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,17] right-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[3,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Ident[2,3] value="b"
    rules: QualifiedRule[4,18] block[6,18]
      prelude[0]: Delim[4,5] value="."
      prelude[1]: Ident[5,6] value="c"
      declarations: Declaration[7,17] name="color" name[7,12] value[13,17]
        value: Ident[13,17] value="blue"
```

## prints {"mode":"beautify"}: code

```
a,
b {
  .c {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a,b{.c{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["op_mini all"]}}: code

```
a,b{.c{color:blue}}
```

## prints {"mode":"copy"}: code

```
a,b{.c{color:blue}}
```
