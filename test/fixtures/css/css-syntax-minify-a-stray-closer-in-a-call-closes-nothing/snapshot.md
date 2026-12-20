## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] function[10,12|10,11] right-square-bracket[12,13] semicolon[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] ident[24,28] left-curly-bracket[28,29] ident[29,36] colon[36,37] ident[37,41] right-curly-bracket[41,42] delim[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,46] colon[46,47] ident[47,48] right-curly-bracket[48,49] right-parenthesis[49,50] right-curly-bracket[50,51] delim[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,57] colon[57,58] number[58,59]integer right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: QualifiedRule[0,51] block[2,51]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,50] name="margin" name[3,9] value[10,50]
      value: Function[10,50] name="f" name[10,11]
        value[0]: RightSquareBracket[12,13] value="]"
        value[1]: Semicolon[13,14] value=";"
        value[2]: Ident[14,19] value="color"
        value[3]: Colon[19,20] value=":"
        value[4]: Ident[20,23] value="red"
        value[5]: RightCurlyBracket[23,24] value="}"
        value[6]: Ident[24,28] value="body"
        value[7]: SimpleBlock[28,42] value="{"
          value[0]: Ident[29,36] value="display"
          value[1]: Colon[36,37] value=":"
          value[2]: Ident[37,41] value="none"
        value[8]: Delim[42,43] value="."
        value[9]: Ident[43,44] value="c"
        value[10]: SimpleBlock[44,49] value="{"
          value[0]: Ident[45,46] value="y"
          value[1]: Colon[46,47] value=":"
          value[2]: Ident[47,48] value="z"
  rules[1]: QualifiedRule[51,60] block[53,60]
    prelude[0]: Delim[51,52] value="."
    prelude[1]: Ident[52,53] value="a"
    declarations: Declaration[54,59] name="top" name[54,57] value[58,59]
      value: Number[58,59] value=0 integer value[58,59]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: f(
    ];color:red}body{
      display: none;
    }.c{
      y: z;
    }
  );
}
.a {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:f(];color:red}body{display:none}.c{y:z});top:0}
```

## prints {"mode":"copy"}: code

```
.a{margin:f(];color:red}body{display:none}.c{y:z})}.a{top:0}
```
