## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,12] right-square-bracket[12,13] left-curly-bracket[13,14] delim[14,15] whitespace[15,16] delim[16,17] ident[17,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] right-curly-bracket[33,34] whitespace[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,34] block[13,34]
    prelude: SimpleBlock[0,13] value="["
      value: Ident[1,12] value="data:foo"
    rules: QualifiedRule[14,33] block[22,33]
      prelude[0]: Delim[14,15] value="&"
      prelude[1]: Whitespace[15,16] value=" "
      prelude[2]: Delim[16,17] value="."
      prelude[3]: Ident[17,22] value="child"
      declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
        value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
[data\3a foo] {
  & .child {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
[data\3a foo]{& .child{color:red}}
```

## prints {"mode":"copy"}: code

```
[data\3a foo]{& .child{color:red}}

```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
[data\3a foo] .child{color:red}
```
