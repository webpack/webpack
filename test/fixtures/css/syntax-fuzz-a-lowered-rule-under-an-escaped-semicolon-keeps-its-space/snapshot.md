## tokenizes: tokens

```
delim[0,1] ident[1,6] left-curly-bracket[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] right-curly-bracket[19,20] whitespace[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,20] block[6,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="foo;"
    rules: QualifiedRule[7,19] block[8,19]
      prelude: Ident[7,8] value="a"
      declarations: Declaration[9,18] name="color" name[9,14] value[15,18]
        value: Ident[15,18] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo\; {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.foo\;{a{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.foo\; a{color:red}
```

## prints {"mode":"copy"}: code

```
.foo\;{a{color:red}}

```
