## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,30] colon[30,31] whitespace[31,32] ident[32,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="supports" name[1,9] block[23,38]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,22] value="("
      value[0]: Ident[11,16] value="color"
      value[1]: Colon[16,17] value=":"
      value[2]: Whitespace[17,18] value=" "
      value[3]: Ident[18,21] value="red"
    prelude[2]: Whitespace[22,23] value=" "
    declarations: Declaration[25,35] name="color" name[25,30] value[32,35]
      value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (color: red) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
@supports(color:red){color:red}
```

## prints {"mode":"copy"}: code

```
@supports (color: red) { color: red; }
```
