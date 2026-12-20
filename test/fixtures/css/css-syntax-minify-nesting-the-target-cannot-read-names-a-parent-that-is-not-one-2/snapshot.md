## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] left-curly-bracket[3,4] delim[4,5] whitespace[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[3,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    rules: QualifiedRule[4,18] block[7,18]
      prelude[0]: Delim[4,5] value="&"
      prelude[1]: Whitespace[5,6] value=" "
      prelude[2]: Ident[6,7] value="c"
      declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
        value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
a b {
  & c {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a b{& c{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
:is(a b) c{color:red}
```

## prints {"mode":"copy"}: code

```
a b{& c{color:red}}
```
