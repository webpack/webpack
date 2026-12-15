## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,16] colon[16,17] function[17,22|17,21] number[22,23]integer comma[23,24] number[24,25]integer comma[25,26] number[26,27]integer comma[27,28] number[28,30]number right-parenthesis[30,31] right-parenthesis[31,32] left-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,36] colon[36,37] dimension[37,40|37,38|38,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: AtRule[0,42] name="supports" name[1,9] block[32,42]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,32] value="("
      value[0]: Ident[11,16] value="color"
      value[1]: Colon[16,17] value=":"
      value[2]: Function[17,31] name="rgba" name[17,21]
        value[0]: Number[22,23] value=0 integer value[22,23]
        value[1]: Comma[23,24] value=","
        value[2]: Number[24,25] value=0 integer value[24,25]
        value[3]: Comma[25,26] value=","
        value[4]: Number[26,27] value=0 integer value[26,27]
        value[5]: Comma[27,28] value=","
        value[6]: Number[28,30] value=0.5 value[28,30]
    rules: QualifiedRule[33,41] block[34,41]
      prelude: Ident[33,34] value="a"
      declarations: Declaration[35,40] name="x" name[35,36] value[37,40]
        value: Dimension[37,40] name="px" value=1 integer name[38,40] value[37,38]
```

## prints {"mode":"beautify"}: code

```
@supports (color: rgba(0,0,0,.5)) {
  a {
    x: 1px;
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(color:rgba(0,0,0,.5)){a{x:1px}}
```

## prints {"mode":"copy"}: code

```
@supports (color:rgba(0,0,0,.5)){a{x:1px}}
```
