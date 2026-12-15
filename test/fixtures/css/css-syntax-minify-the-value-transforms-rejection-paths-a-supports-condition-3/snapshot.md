## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] function[17,22|17,21] dimension[22,25|22,23|23,25]integer whitespace[25,26] delim[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="supports" name[1,9] block[33,47]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,33] value="("
      value[0]: Ident[11,16] value="width"
      value[1]: Colon[16,17] value=":"
      value[2]: Function[17,32] name="calc" name[17,21]
        value[0]: Dimension[22,25] name="px" value=1 integer name[23,25] value[22,23]
        value[1]: Whitespace[25,26] value=" "
        value[2]: Delim[26,27] value="+"
        value[3]: Whitespace[27,28] value=" "
        value[4]: Dimension[28,31] name="px" value=2 integer name[29,31] value[28,29]
    rules: QualifiedRule[34,46] block[35,46]
      prelude: Ident[34,35] value="a"
      declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
        value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (width: calc(1px + 2px)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(width:calc(1px + 2px)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (width:calc(1px + 2px)){a{color:red}}
```
