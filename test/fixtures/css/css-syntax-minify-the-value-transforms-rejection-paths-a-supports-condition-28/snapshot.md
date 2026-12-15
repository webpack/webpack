## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] function[7,16|7,15] whitespace[16,17] ident[17,24] whitespace[24,25] colon[25,26] whitespace[26,27] ident[27,31] whitespace[31,32] right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="media" name[1,6] block[33,47]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Function[7,33] name="supports" name[7,15]
      value[0]: Whitespace[16,17] value=" "
      value[1]: Ident[17,24] value="display"
      value[2]: Whitespace[24,25] value=" "
      value[3]: Colon[25,26] value=":"
      value[4]: Whitespace[26,27] value=" "
      value[5]: Ident[27,31] value="grid"
      value[6]: Whitespace[31,32] value=" "
    rules: QualifiedRule[34,46] block[35,46]
      prelude: Ident[34,35] value="a"
      declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
        value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
@media supports( display : grid ) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@media supports(display : grid){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@media supports( display : grid ){a{color:red}}
```
