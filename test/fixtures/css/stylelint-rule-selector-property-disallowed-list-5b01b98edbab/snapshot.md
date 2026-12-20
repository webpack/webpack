## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] ident[5,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[10,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Ident[5,9] value="form"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,22] name="color" name[12,17] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo form {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.foo form{color:red}
```

## prints {"mode":"copy"}: code

```
.foo form { color: red; }
```
