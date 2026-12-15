## tokenizes: tokens

```
ident[0,3] whitespace[3,7] comment[7,16|9,14|7,9]/* whitespace[16,20] delim[20,21] ident[21,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,7] value="    "
    prelude[2]: Whitespace[16,20] value="    "
    prelude[3]: Delim[20,21] value="."
    prelude[4]: Ident[21,24] value="foo"
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
div /* wtf */ .foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
div .foo{color:red}
```

## prints {"mode":"copy"}: code

```
div    /* wtf */    .foo{color:red}
```
