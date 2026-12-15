## tokenizes: tokens

```
ident[0,1] whitespace[1,2] comment[2,12|4,10|2,4]/* whitespace[12,13] delim[13,14] whitespace[14,15] comment[15,24|17,22|15,17]/* whitespace[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[26,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Delim[13,14] value="+"
    prelude[4]: Whitespace[14,15] value=" "
    prelude[5]: Whitespace[24,25] value=" "
    prelude[6]: Ident[25,26] value="b"
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
a /*before*/ + /*after*/ b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a+b{color:red}
```

## prints {"mode":"copy"}: code

```
a /*before*/ + /*after*/ b{color:red}
```
