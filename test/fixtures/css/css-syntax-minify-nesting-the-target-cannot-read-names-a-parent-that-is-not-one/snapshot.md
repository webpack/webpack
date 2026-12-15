## tokenizes: tokens

```
ident[0,1] comma[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,9] colon[9,10] ident[10,13] semicolon[13,14] delim[14,15] whitespace[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,28] right-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[3,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Ident[2,3] value="b"
    declarations: Declaration[4,13] name="color" name[4,9] value[10,13]
      value: Ident[10,13] value="red"
    rules: QualifiedRule[14,29] block[17,29]
      prelude[0]: Delim[14,15] value="&"
      prelude[1]: Whitespace[15,16] value=" "
      prelude[2]: Ident[16,17] value="c"
      declarations: Declaration[18,28] name="color" name[18,23] value[24,28]
        value: Ident[24,28] value="blue"
```

## prints {"mode":"beautify"}: code

```
a,
b {
  color: red;
  & c {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a,b{color:red;& c{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a,b{color:red}:is(a,b) c{color:blue}
```

## prints {"mode":"copy"}: code

```
a,b{color:red;& c{color:blue}}
```
