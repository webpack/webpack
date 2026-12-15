## tokenizes: tokens

```
ident[0,1] delim[1,2] ident[2,8] left-curly-bracket[8,9] delim[9,10] whitespace[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[8,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,8] value="123"
    rules: QualifiedRule[9,23] block[12,23]
      prelude[0]: Delim[9,10] value="&"
      prelude[1]: Whitespace[10,11] value=" "
      prelude[2]: Ident[11,12] value="b"
      declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
        value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
a.\31 23 {
  & b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a.\31 23{& b{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
:is(a.\31 23) b{color:red}
```

## prints {"mode":"copy"}: code

```
a.\31 23{& b{color:red}}
```
