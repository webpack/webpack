## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,15] colon[15,16] number[16,17]integer right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,39] right-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: AtRule[0,41] name="supports" name[1,9] block[18,41]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,18] value="("
      value[0]: Ident[11,15] value="flex"
      value[1]: Colon[15,16] value=":"
      value[2]: Number[16,17] value=1 integer value[16,17]
    rules: QualifiedRule[19,40] block[27,40]
      prelude: Ident[19,27] value="selector"
      declarations: Declaration[28,39] name="color" name[28,33] value[34,39]
        value: Ident[34,39] value="green"
```

## prints {"mode":"beautify"}: code

```
@supports (flex: 1) {
  selector {
    color: green;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(flex:1){selector{color:green}}
```

## prints {"mode":"copy"}: code

```
@supports (flex:1){selector{color:green}}
```
