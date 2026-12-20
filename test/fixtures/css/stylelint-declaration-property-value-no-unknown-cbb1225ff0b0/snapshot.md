## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] string[16,22|17,21] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="margin-top" name[4,14] value[16,22]
      value: String[16,22] value="10px" value[17,21]
```

## prints {"mode":"beautify"}: code

```
a {
  margin-top: "10px";
}

```

## prints {"mode":"minify"}: code

```
a{margin-top:"10px"}
```

## prints {"mode":"copy"}: code

```
a { margin-top: "10px"; }
```
