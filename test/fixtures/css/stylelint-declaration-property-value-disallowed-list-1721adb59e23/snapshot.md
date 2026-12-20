## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] string[19,24|20,23] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[10,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,24] name="color" name[12,17] value[19,24]
      value: String[19,24] value="red" value[20,23]
```

## prints {"mode":"beautify"}: code

```
a::before {
  color: "red";
}

```

## prints {"mode":"minify"}: code

```
a:before{color:"red"}
```

## prints {"mode":"copy"}: code

```
a::before { color: "red"}
```
