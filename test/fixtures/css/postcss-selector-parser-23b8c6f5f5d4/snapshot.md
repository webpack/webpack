## tokenizes: tokens

```
ident[0,3] comment[3,12|5,10|3,5]/* delim[12,13] ident[13,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Delim[12,13] value="."
    prelude[2]: Ident[13,16] value="foo"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
div/* wtf */.foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
div.foo{color:red}
```

## prints {"mode":"copy"}: code

```
div/* wtf */.foo{color:red}
```
