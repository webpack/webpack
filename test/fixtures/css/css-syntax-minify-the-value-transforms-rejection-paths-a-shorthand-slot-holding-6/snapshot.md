## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] ident[18,21] whitespace[21,22] ident[22,28] whitespace[28,29] ident[29,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="background" name[2,12] value[13,35]
      value[0]: Ident[13,17] value="none"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Ident[18,21] value="red"
      value[3]: Whitespace[21,22] value=" "
      value[4]: Ident[22,28] value="repeat"
      value[5]: Whitespace[28,29] value=" "
      value[6]: Ident[29,35] value="scroll"
```

## prints {"mode":"beautify"}: code

```
a {
  background: none red repeat scroll;
}

```

## prints {"mode":"minify"}: code

```
a{background:red}
```

## prints {"mode":"copy"}: code

```
a{background:none red repeat scroll}
```
