## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] comment[5,20|7,18|5,7]/* whitespace[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[21,32]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="bar"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Whitespace[20,21] value=" "
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
.bar /* comment 3 */ {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.bar{color:red}
```

## prints {"mode":"copy"}: code

```
.bar /* comment 3 */ {color:red}
```
