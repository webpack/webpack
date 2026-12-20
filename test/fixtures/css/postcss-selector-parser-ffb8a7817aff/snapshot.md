## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,15|5,14] dimension[15,17|15,16|16,17]integer whitespace[17,18] delim[18,19] whitespace[19,20] number[20,21]integer right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[22,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,22] name="nth-child" name[5,14]
      value[0]: Dimension[15,17] name="n" value=2 integer name[16,17] value[15,16]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Delim[18,19] value="+"
      value[3]: Whitespace[19,20] value=" "
      value[4]: Number[20,21] value=1 integer value[20,21]
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo:nth-child(2n + 1) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.foo:nth-child(odd){color:red}
```

## prints {"mode":"copy"}: code

```
.foo:nth-child(2n + 1){color:red}
```
