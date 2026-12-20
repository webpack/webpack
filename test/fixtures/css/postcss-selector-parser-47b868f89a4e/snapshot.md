## tokenizes: tokens

```
whitespace[0,1] left-square-bracket[1,2] whitespace[2,4] ident[4,11] delim[11,12] ident[12,16] delim[16,17] ident[17,21] right-square-bracket[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[1,33] block[22,33]
    prelude: SimpleBlock[1,22] value="["
      value[0]: Whitespace[2,4] value="  "
      value[1]: Ident[4,11] value="postcss"
      value[2]: Delim[11,12] value="|"
      value[3]: Ident[12,16] value="href"
      value[4]: Delim[16,17] value="="
      value[5]: Ident[17,21] value="test"
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
[postcss|href="test"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[postcss|href=test]{color:red}
```

## prints {"mode":"copy"}: code

```
 [  postcss|href=test]{color:red}
```
