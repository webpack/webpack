## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[2,18]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,17] block[6,17]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Ident[4,6] value="-x"
      declarations: Declaration[7,16] name="color" name[7,12] value[13,16]
        value: Ident[13,16] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  &-x {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{&-x{color:red}}
```

## prints {"mode":"copy"}: code

```
.a{&-x{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
-x.a{color:red}
```
