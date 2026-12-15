## tokenizes: tokens

```
ident[0,3] comment[3,12|5,10|3,5]/* whitespace[12,13] delim[13,14] ident[14,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[17,28]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[12,13] value=" "
    prelude[2]: Delim[13,14] value="."
    prelude[3]: Ident[14,17] value="foo"
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
div/* wtf */ .foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
div .foo{color:red}
```

## prints {"mode":"copy"}: code

```
div/* wtf */ .foo{color:red}
```
