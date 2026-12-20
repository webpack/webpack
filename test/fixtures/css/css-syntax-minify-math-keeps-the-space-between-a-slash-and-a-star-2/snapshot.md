## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] function[14,19|14,18] dimension[19,23|19,21|21,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] delim[26,27] number[27,28]integer right-parenthesis[28,29] right-parenthesis[29,30] left-curly-bracket[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] colon[34,35] ident[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[30,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,30] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Colon[13,14] value=":"
      value[2]: Function[14,29] name="calc" name[14,18]
        value[0]: Dimension[19,23] name="px" value=10 integer name[21,23] value[19,21]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Delim[24,25] value="/"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Delim[26,27] value="*"
        value[5]: Number[27,28] value=2 integer value[27,28]
    rules: QualifiedRule[31,37] block[32,37]
      prelude: Ident[31,32] value="a"
      declarations: Declaration[33,36] name="b" name[33,34] value[35,36]
        value: Ident[35,36] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (width: calc(10px / *2)) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width:calc(10px/ *2)){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (width:calc(10px / *2)){a{b:c}}
```
