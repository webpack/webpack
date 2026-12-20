## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] string[15,39|16,38] semicolon[39,40] whitespace[40,41] left-square-bracket[41,42] ident[42,45] delim[45,46] ident[46,49] delim[49,50] ident[50,53] right-square-bracket[53,54] whitespace[54,55] left-curly-bracket[55,56] right-curly-bracket[56,57] whitespace[57,58] left-square-bracket[58,59] delim[59,60] delim[60,61] ident[61,64] right-square-bracket[64,65] whitespace[65,66] left-curly-bracket[66,67] right-curly-bracket[67,68] whitespace[68,69] left-square-bracket[69,70] delim[70,71] ident[71,74] right-square-bracket[74,75] whitespace[75,76] left-curly-bracket[76,77] right-curly-bracket[77,78] whitespace[78,79] left-square-bracket[79,80] ident[80,83] right-square-bracket[83,84] whitespace[84,85] left-curly-bracket[85,86] right-curly-bracket[86,87] whitespace[87,88] end=88
```

## parses: tree

```
Stylesheet[0,88]
  rules[0]: AtRule[0,39] name="namespace" name[1,10]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
    prelude[3]: String[15,39] value="http://www.example.com" value[16,38]
  rules[1]: QualifiedRule[41,57] block[55,57]
    prelude[0]: SimpleBlock[41,54] value="["
      value[0]: Ident[42,45] value="foo"
      value[1]: Delim[45,46] value="|"
      value[2]: Ident[46,49] value="att"
      value[3]: Delim[49,50] value="="
      value[4]: Ident[50,53] value="val"
    prelude[1]: Whitespace[54,55] value=" "
  rules[2]: QualifiedRule[58,68] block[66,68]
    prelude[0]: SimpleBlock[58,65] value="["
      value[0]: Delim[59,60] value="*"
      value[1]: Delim[60,61] value="|"
      value[2]: Ident[61,64] value="att"
    prelude[1]: Whitespace[65,66] value=" "
  rules[3]: QualifiedRule[69,78] block[76,78]
    prelude[0]: SimpleBlock[69,75] value="["
      value[0]: Delim[70,71] value="|"
      value[1]: Ident[71,74] value="att"
    prelude[1]: Whitespace[75,76] value=" "
  rules[4]: QualifiedRule[79,87] block[85,87]
    prelude[0]: SimpleBlock[79,84] value="["
      value: Ident[80,83] value="att"
    prelude[1]: Whitespace[84,85] value=" "
```

## prints {"mode":"beautify"}: code

```
@namespace foo "http://www.example.com";
[foo|att="val"] {
}
[*|att] {
}
[|att] {
}
[att] {
}

```

## prints {"mode":"minify"}: code

```
@namespace foo "http://www.example.com";[foo|att=val]{}
```

## prints {"mode":"copy"}: code

```
@namespace foo "http://www.example.com";
[foo|att=val] {}
[*|att] {}
[|att] {}
[att] {}

```
