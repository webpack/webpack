## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] delim[4,5] delim[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    rules: QualifiedRule[3,18] block[7,18]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Delim[4,5] value="|"
      prelude[2]: Delim[5,6] value="|"
      prelude[3]: Ident[6,7] value="b"
      declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
        value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  &||b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{&||b{color:red}}
```

## prints {"mode":"copy"}: code

```
.a{&||b{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
:is(.a)||b{color:red}
```
