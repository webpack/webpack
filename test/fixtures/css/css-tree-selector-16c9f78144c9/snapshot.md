## tokenizes: tokens

```
ident[0,1] whitespace[1,3] delim[3,4] whitespace[4,6] ident[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] ident[14,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[7,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,3] value="  "
    prelude[2]: Delim[3,4] value="+"
    prelude[3]: Whitespace[4,6] value="  "
    prelude[4]: Ident[6,7] value="b"
    declarations: Declaration[8,17] name="color" name[8,13] value[14,17]
      value: Ident[14,17] value="red"
```

## prints {"mode":"beautify"}: code

```
a + b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a+b{color:red}
```

## prints {"mode":"copy"}: code

```
a  +  b{color:red}
```
