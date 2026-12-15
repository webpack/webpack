## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] comma[14,15] left-curly-bracket[15,16] left-square-bracket[16,17] left-parenthesis[17,18] left-curly-bracket[18,19] left-parenthesis[19,20] right-parenthesis[20,21] right-curly-bracket[21,22] right-parenthesis[22,23] left-parenthesis[23,24] right-parenthesis[24,25] left-parenthesis[25,26] right-parenthesis[26,27] left-square-bracket[27,28] left-parenthesis[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] right-parenthesis[31,32] right-square-bracket[32,33] right-square-bracket[33,34] right-curly-bracket[34,35] left-square-bracket[35,36] left-curly-bracket[36,37] left-parenthesis[37,38] right-parenthesis[38,39] right-curly-bracket[39,40] right-square-bracket[40,41] left-parenthesis[41,42] left-square-bracket[42,43] right-square-bracket[43,44] right-parenthesis[44,45] right-parenthesis[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,46] name="p" name[2,3] value[4,46]
      value: Function[4,46] name="var" name[4,7]
        value[0]: Ident[8,14] value="--name"
        value[1]: Comma[14,15] value=","
        value[2]: SimpleBlock[15,35] value="{"
          value: SimpleBlock[16,34] value="["
            value[0]: SimpleBlock[17,23] value="("
              value: SimpleBlock[18,22] value="{"
                value: SimpleBlock[19,21] value="("
            value[1]: SimpleBlock[23,25] value="("
            value[2]: SimpleBlock[25,27] value="("
            value[3]: SimpleBlock[27,33] value="["
              value: SimpleBlock[28,32] value="("
                value: SimpleBlock[29,31] value="{"
        value[3]: SimpleBlock[35,41] value="["
          value: SimpleBlock[36,40] value="{"
            value: SimpleBlock[37,39] value="("
        value[4]: SimpleBlock[41,45] value="("
          value: SimpleBlock[42,44] value="["
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(--name, {[({()})()()[({})]]}[{()}]([]));
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name,{[({()})()()[({})]]}[{()}]([]))}
```

## prints {"mode":"copy"}: code

```
a{p:var(--name,{[({()})()()[({})]]}[{()}]([]))}
```
