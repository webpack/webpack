## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] number[16,17]integer semicolon[17,18] ident[18,31] colon[31,32] ident[32,38] semicolon[38,39] ident[39,52] colon[52,53] ident[53,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[1,57]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="outline-width" name[2,15] value[16,17]
      value: Number[16,17] value=3 integer value[16,17]
    declarations[1]: Declaration[18,38] name="outline-style" name[18,31] value[32,38]
      value: Ident[32,38] value="dashed"
    declarations[2]: Declaration[39,56] name="outline-color" name[39,52] value[53,56]
      value: Ident[53,56] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  outline-width: 3;
  outline-style: dashed;
  outline-color: red;
}

```

## prints {"mode":"minify"}: code

```
a{outline-width:3;outline-style:dashed;outline-color:red}
```

## prints {"mode":"copy"}: code

```
a{outline-width:3;outline-style:dashed;outline-color:red}
```
