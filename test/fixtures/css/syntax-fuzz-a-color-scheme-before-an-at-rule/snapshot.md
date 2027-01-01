## tokenizes: tokens

```
function[0,11|0,10] right-parenthesis[11,12] left-curly-bracket[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] right-curly-bracket[15,16] left-square-bracket[16,17] ident[17,18] delim[18,19] ident[19,20] right-square-bracket[20,21] left-square-bracket[21,22] ident[22,23] right-square-bracket[23,24] delim[24,25] function[25,27|25,26] string[27,29|28,28] right-parenthesis[29,30] whitespace[30,31] left-square-bracket[31,32] ident[32,33] right-square-bracket[33,34] left-curly-bracket[34,35] ident[35,47] colon[47,48] ident[48,54] semicolon[54,55] at-keyword[55,57|56,57] left-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules[0]: QualifiedRule[0,16] block[12,16]
    prelude: Function[0,12] name="light-dark" name[0,10]
    rules: QualifiedRule[13,15] block[13,15]
  rules[1]: QualifiedRule[16,58] block[34,58]
    prelude[0]: SimpleBlock[16,21] value="["
      value[0]: Ident[17,18] value="a"
      value[1]: Delim[18,19] value="="
      value[2]: Ident[19,20] value="a"
    prelude[1]: SimpleBlock[21,24] value="["
      value: Ident[22,23] value="a"
    prelude[2]: Delim[24,25] value="."
    prelude[3]: Function[25,30] name="a" name[25,26]
      value: String[27,29] value[28,28]
    prelude[4]: Whitespace[30,31] value=" "
    prelude[5]: SimpleBlock[31,34] value="["
      value: Ident[32,33] value="a"
    declarations: Declaration[35,54] name="color-scheme" name[35,47] value[48,54]
      value: Ident[48,54] value="normal"
    rules: AtRule[55,58] name="a" name[56,57] block[57,58]
```

## prints {"mode":"beautify"}: code

```
light-dark() {
   {
  }
}
[a="a"][a].a("") [a] {
  color-scheme: normal;
  @a {
  }
}

```

## prints {"mode":"minify"}: code

```
[a=a][a].a("") [a]{color-scheme:normal;@a{}}
```

## prints {"mode":"copy"}: code

```
light-dark(){{}}[a=a][a].a("") [a]{color-scheme:normal;@a{
```
