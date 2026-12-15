## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,13] left-curly-bracket[13,14] ident[14,20] colon[20,21] string[21,24|22,23] semicolon[24,25] ident[25,33] colon[33,34] ident[34,39] semicolon[39,40] ident[40,53] colon[53,54] warning[56,57]:newline-in-string bad-string[54,56|55,56] whitespace[56,57] semicolon[57,58] ident[58,63] colon[63,64] ident[64,67] right-curly-bracket[67,68] ident[68,69] left-curly-bracket[69,70] ident[70,71] colon[71,72] ident[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules[0]: AtRule[0,68] name="property" name[1,9] block[13,68]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,13] value="--x"
    declarations[0]: Declaration[14,24] name="syntax" name[14,20] value[21,24]
      value: String[21,24] value="*" value[22,23]
    declarations[1]: Declaration[25,39] name="inherits" name[25,33] value[34,39]
      value: Ident[34,39] value="false"
    declarations[2]: Declaration[40,57] name="initial-value" name[40,53] value[54,56]
      value: BadString[54,56] value="\"a" value[55,56]
    declarations[3]: Declaration[58,67] name="color" name[58,63] value[64,67]
      value: Ident[64,67] value="red"
  rules[1]: QualifiedRule[68,74] block[69,74]
    prelude: Ident[68,69] value="b"
    declarations: Declaration[70,73] name="c" name[70,71] value[72,73]
      value: Ident[72,73] value="d"
```

## parses: errors

```
warning[56,57]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
@property --x {
  syntax: "*";
  inherits: false;
  initial-value: "a
;
  color: red;
}
b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
@property --x{syntax:"*";inherits:false;initial-value:"a
;color:red}b{c:d}
```

## prints {"mode":"copy"}: code

```
@property --x{syntax:"*";inherits:false;initial-value:"a
;color:red}b{c:d}
```
