## tokenizes: tokens

```
whitespace[0,1] left-square-bracket[1,2] whitespace[2,4] delim[4,5] delim[5,6] ident[6,10] delim[10,11] ident[11,15] right-square-bracket[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[1,27] block[16,27]
    prelude: SimpleBlock[1,16] value="["
      value[0]: Whitespace[2,4] value="  "
      value[1]: Delim[4,5] value="*"
      value[2]: Delim[5,6] value="|"
      value[3]: Ident[6,10] value="href"
      value[4]: Delim[10,11] value="="
      value[5]: Ident[11,15] value="test"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
[*|href="test"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[*|href=test]{color:red}
```

## prints {"mode":"copy"}: code

```
 [  *|href=test]{color:red}
```
