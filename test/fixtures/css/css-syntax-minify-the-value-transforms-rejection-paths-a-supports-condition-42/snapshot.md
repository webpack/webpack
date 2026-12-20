## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] function[17,22|17,21] number[22,23]integer comma[23,24] number[24,25]integer comma[25,26] number[26,27]integer comma[27,28] number[28,31]number right-parenthesis[31,32] right-parenthesis[32,33] left-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,41] colon[41,42] ident[42,45] right-curly-bracket[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: AtRule[0,47] name="supports" name[1,9] block[33,47]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,33] value="("
      value[0]: Ident[11,16] value="color"
      value[1]: Colon[16,17] value=":"
      value[2]: Function[17,32] name="rgba" name[17,21]
        value[0]: Number[22,23] value=0 integer value[22,23]
        value[1]: Comma[23,24] value=","
        value[2]: Number[24,25] value=0 integer value[24,25]
        value[3]: Comma[25,26] value=","
        value[4]: Number[26,27] value=0 integer value[26,27]
        value[5]: Comma[27,28] value=","
        value[6]: Number[28,31] value=0.5 value[28,31]
    rules: QualifiedRule[34,46] block[35,46]
      prelude: Ident[34,35] value="a"
      declarations: Declaration[36,45] name="color" name[36,41] value[42,45]
        value: Ident[42,45] value="red"
```

## prints {"mode":"beautify"}: code

```
@supports (color: rgba(0,0,0,0.5)) {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(color:rgba(0,0,0,.5)){a{color:red}}
```

## prints {"mode":"copy"}: code

```
@supports (color:rgba(0,0,0,0.5)){a{color:red}}
```
