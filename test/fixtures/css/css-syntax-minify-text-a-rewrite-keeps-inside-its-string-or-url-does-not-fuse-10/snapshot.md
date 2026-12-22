## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,20] block[9,20]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Ident[4,9] value="1x"
      declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
        value: Ident[16,19] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  &\31 x {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{&\31x{color:red}}
```

## prints {"mode":"copy"}: code

```
.a{&\31 x{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
\31x.a{color:red}
```
