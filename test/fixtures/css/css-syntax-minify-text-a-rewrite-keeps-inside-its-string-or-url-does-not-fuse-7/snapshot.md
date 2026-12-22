## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,7] delim[7,8] ident[8,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[2,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,23] block[12,23]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Ident[4,7] value="svg"
      prelude[2]: Delim[7,8] value="|"
      prelude[3]: Ident[8,12] value="rect"
      declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
        value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  &svg|rect {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{&svg|rect{color:red}}
```

## prints {"mode":"copy"}: code

```
.a{&svg|rect{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
svg|rect.a{color:red}
```
