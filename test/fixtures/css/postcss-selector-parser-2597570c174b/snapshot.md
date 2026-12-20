## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] ident[6,10] comment[10,19|12,17|10,12]/* ident[19,20] right-square-bracket[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[21,32]
    prelude: SimpleBlock[0,21] value="["
      value[0]: Ident[1,5] value="href"
      value[1]: Delim[5,6] value="="
      value[2]: Ident[6,10] value="test"
      value[3]: Ident[19,20] value="i"
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
[href=test/* wow */i] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href=test i]{color:red}
```

## prints {"mode":"copy"}: code

```
[href=test/* wow */i]{color:red}
```
