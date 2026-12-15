## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] whitespace[3,4] delim[4,5] ident[5,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,22] block[11,22]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Whitespace[3,4] value=" "
      prelude[2]: Delim[4,5] value="."
      prelude[3]: Ident[5,11] value="123"
      declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
        value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  & .\31 23 {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{& .\31 23{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a .\31 23{color:red}
```

## prints {"mode":"copy"}: code

```
a{& .\31 23{color:red}}
```
