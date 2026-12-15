## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,19] comma[19,20] whitespace[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[23,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,19] value="-moz-placeholder"
    prelude[4]: Comma[19,20] value=","
    prelude[5]: Whitespace[20,21] value="\n"
    prelude[6]: Ident[21,22] value="b"
    prelude[7]: Whitespace[22,23] value=" "
    declarations: Declaration[25,35] name="color" name[25,30] value[32,35]
      value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
a::-moz-placeholder,
b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a::-moz-placeholder,b{color:red}
```

## prints {"mode":"copy"}: code

```
a::-moz-placeholder,
b { color: red; }
```
