## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] delim[5,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,19] block[8,19]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Ident[4,5] value="x"
      prelude[2]: Delim[5,6] value="|"
      prelude[3]: Delim[6,7] value="."
      prelude[4]: Ident[7,8] value="b"
      declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
        value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  &x|.b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{&x|.b{color:red}}
```

## prints {"mode":"copy"}: code

```
.a{&x|.b{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
x.a|.b{color:red}
```
