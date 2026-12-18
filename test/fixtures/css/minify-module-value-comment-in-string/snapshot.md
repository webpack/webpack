## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,21] colon[21,22] string[22,27|23,26] right-curly-bracket[27,28] colon[28,29] function[29,36|29,35] string[36,39|37,38] right-parenthesis[39,40] left-curly-bracket[40,41] ident[41,44] colon[44,45] ident[45,51] right-curly-bracket[51,52] whitespace[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="b"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="Red"
  rules[1]: QualifiedRule[12,28] block[13,28]
    prelude: Ident[12,13] value="a"
    declarations: Declaration[14,27] name="content" name[14,21] value[22,27]
      value: String[22,27] value=":/*" value[23,26]
  rules[2]: QualifiedRule[28,52] block[40,52]
    prelude[0]: Colon[28,29] value=":"
    prelude[1]: Function[29,40] name="import" name[29,35]
      value: String[36,39] value="x" value[37,38]
    declarations: Declaration[41,51] name="Red" name[41,44] value[45,51]
      value: Ident[45,51] value="remote"
```

## prints {"mode":"beautify"}: code

```
b {
  color: Red;
}
a {
  content: ":/*";
}
:import("x") {
  Red: remote;
}

```

## prints {"mode":"minify"}: code

```
b{color:Red}a{content:":/*"}:import("x"){Red:remote}
```

## prints {"mode":"copy"}: code

```
b{color:Red}a{content:":/*"}:import("x"){Red:remote}

```
