## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] comment[5,20|7,18|5,7]/* whitespace[20,21] delim[21,22] whitespace[22,23] delim[23,24] ident[24,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[27,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="bar"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Whitespace[20,21] value=" "
    prelude[4]: Delim[21,22] value=">"
    prelude[5]: Whitespace[22,23] value=" "
    prelude[6]: Delim[23,24] value="."
    prelude[7]: Ident[24,27] value="foo"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
.bar /* comment 3 */ > .foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.bar>.foo{color:red}
```

## prints {"mode":"copy"}: code

```
.bar /* comment 3 */ > .foo{color:red}
```
