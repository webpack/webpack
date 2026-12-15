## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,20] colon[20,21] dimension[21,24|21,22|22,24]integer right-parenthesis[24,25] left-curly-bracket[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,9] block[25,40]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,25] value="("
      value[0]: Ident[11,20] value="min-width"
      value[1]: Colon[20,21] value=":"
      value[2]: Dimension[21,24] name="px" value=1 integer name[22,24] value[21,22]
    rules: QualifiedRule[26,39] block[28,39]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="a"
      declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
        value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
@\6d edia (min-width: 1px) {
  .a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=1px){.a{color:red}}
```

## prints {"mode":"minify","transforms":{"rewriteEscapes":false}}: code

```
@\6d edia (width>=1px){.a{color:red}}
```

## prints {"mode":"copy"}: code

```
@\6d edia (min-width:1px){.a{color:red}}
```
