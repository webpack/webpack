## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,19] colon[19,20] whitespace[20,21] string[21,32|22,31] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[10,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,32] name="content" name[12,19] value[21,32]
      value: String[21,32] value="3.12345px" value[22,31]
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: "3.12345px";
}

```

## prints {"mode":"minify"}: code

```
a:before{content:"3.12345px"}
```

## prints {"mode":"copy"}: code

```
a::before { content: "3.12345px"; }
```
