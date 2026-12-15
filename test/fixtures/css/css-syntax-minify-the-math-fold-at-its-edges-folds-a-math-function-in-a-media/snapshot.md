## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] function[14,19|14,18] dimension[19,23|19,21|21,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer right-parenthesis[29,30] right-parenthesis[30,31] left-curly-bracket[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,35] colon[35,36] ident[36,37] right-curly-bracket[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: AtRule[0,39] name="media" name[1,6] block[31,39]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,31] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Colon[13,14] value=":"
      value[2]: Function[14,30] name="calc" name[14,18]
        value[0]: Dimension[19,23] name="px" value=10 integer name[21,23] value[19,21]
        value[1]: Whitespace[23,24] value=" "
        value[2]: Delim[24,25] value="+"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Dimension[26,29] name="px" value=5 integer name[27,29] value[26,27]
    rules: QualifiedRule[32,38] block[33,38]
      prelude: Ident[32,33] value="a"
      declarations: Declaration[34,37] name="b" name[34,35] value[36,37]
        value: Ident[36,37] value="c"
```

## prints {"mode":"beautify"}: code

```
@media (width: calc(10px + 5px)) {
  a {
    b: c;
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width:15px){a{b:c}}
```

## prints {"mode":"copy"}: code

```
@media (width:calc(10px + 5px)){a{b:c}}
```
