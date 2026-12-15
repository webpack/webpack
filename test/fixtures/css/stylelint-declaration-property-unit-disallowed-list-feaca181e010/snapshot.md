## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,21] colon[21,22] whitespace[22,23] string[23,29|24,28] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[10,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,29] name="font-size" name[12,21] value[23,29]
      value: String[23,29] value="10px" value[24,28]
```

## prints {"mode":"beautify"}: code

```
a::before {
  font-size: "10px";
}

```

## prints {"mode":"minify"}: code

```
a:before{font-size:"10px"}
```

## prints {"mode":"copy"}: code

```
a::before { font-size: "10px"}
```
