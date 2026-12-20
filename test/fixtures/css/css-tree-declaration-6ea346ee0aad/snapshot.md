## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] left-curly-bracket[8,9] left-square-bracket[9,10] left-parenthesis[10,11] left-curly-bracket[11,12] left-parenthesis[12,13] right-parenthesis[13,14] right-curly-bracket[14,15] right-parenthesis[15,16] left-parenthesis[16,17] right-parenthesis[17,18] left-parenthesis[18,19] right-parenthesis[19,20] left-square-bracket[20,21] left-parenthesis[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] right-parenthesis[24,25] right-square-bracket[25,26] right-square-bracket[26,27] right-curly-bracket[27,28] left-square-bracket[28,29] left-curly-bracket[29,30] left-parenthesis[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] right-square-bracket[33,34] left-parenthesis[34,35] left-square-bracket[35,36] right-square-bracket[36,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="--var" name[2,7] value[8,38]
      value[0]: SimpleBlock[8,28] value="{"
        value: SimpleBlock[9,27] value="["
          value[0]: SimpleBlock[10,16] value="("
            value: SimpleBlock[11,15] value="{"
              value: SimpleBlock[12,14] value="("
          value[1]: SimpleBlock[16,18] value="("
          value[2]: SimpleBlock[18,20] value="("
          value[3]: SimpleBlock[20,26] value="["
            value: SimpleBlock[21,25] value="("
              value: SimpleBlock[22,24] value="{"
      value[1]: SimpleBlock[28,34] value="["
        value: SimpleBlock[29,33] value="{"
          value: SimpleBlock[30,32] value="("
      value[2]: SimpleBlock[34,38] value="("
        value: SimpleBlock[35,37] value="["
```

## prints {"mode":"beautify"}: code

```
a {
  --var: {[({()})()()[({})]]}[{()}]([]);
}

```

## prints {"mode":"minify"}: code

```
a{--var:{[({()})()()[({})]]}[{()}]([])}
```

## prints {"mode":"copy"}: code

```
a{--var:{[({()})()()[({})]]}[{()}]([])}
```
