## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] delim[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[2,17]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,16] block[5,16]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Delim[4,5] value="*"
      declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
        value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  &* {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{&*{color:red}}
```

## prints {"mode":"copy"}: code

```
.a{&*{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.a{color:red}
```
