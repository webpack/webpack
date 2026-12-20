## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,4] comment[4,20|6,18|4,6]/* ident[20,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[25,36]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,4] value="  "
    prelude[3]: Ident[20,25] value="label"
    declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
      value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
.a /*test comment*/label {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a label{color:red}
```

## prints {"mode":"copy"}: code

```
.a  /*test comment*/label{color:red}
```
