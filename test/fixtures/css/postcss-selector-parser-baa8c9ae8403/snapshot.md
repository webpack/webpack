## tokenizes: tokens

```
ident[0,3] whitespace[3,4] comment[4,13|6,11|4,6]/* whitespace[13,14] delim[14,15] whitespace[15,16] delim[16,17] ident[17,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[20,31]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Delim[14,15] value=">"
    prelude[4]: Whitespace[15,16] value=" "
    prelude[5]: Delim[16,17] value="."
    prelude[6]: Ident[17,20] value="foo"
    declarations: Declaration[21,30] name="color" name[21,26] value[27,30]
      value: Ident[27,30] value="red"
```

## prints {"mode":"beautify"}: code

```
div /* wtf */ > .foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
div>.foo{color:red}
```

## prints {"mode":"copy"}: code

```
div /* wtf */ > .foo{color:red}
```
