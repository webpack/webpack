## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] whitespace[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,16] right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[1,18]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,17] block[5,17]
      prelude[0]: Delim[2,3] value="&"
      prelude[1]: Whitespace[3,4] value=" "
      prelude[2]: Ident[4,5] value="b"
      declarations: Declaration[6,16] name="color" name[6,11] value[12,16]
        value: Ident[12,16] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  & b {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a{& b{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a b{color:blue}
```

## prints {"mode":"copy"}: code

```
a{& b{color:blue}}
```
