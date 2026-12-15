## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,4] comment[4,20|6,18|4,6]/* whitespace[20,22] ident[22,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[27,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,4] value="  "
    prelude[3]: Whitespace[20,22] value="  "
    prelude[4]: Ident[22,27] value="label"
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
.a /*test comment*/ label {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a label{color:red}
```

## prints {"mode":"copy"}: code

```
.a  /*test comment*/  label{color:red}
```
