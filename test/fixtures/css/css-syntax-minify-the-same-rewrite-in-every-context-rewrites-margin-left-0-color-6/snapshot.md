## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,45] colon[45,46] number[46,47]integer semicolon[47,48] ident[48,53] colon[53,54] ident[54,57] semicolon[57,58] ident[58,77] colon[77,78] dimension[78,81|78,79|79,81]integer semicolon[81,82] ident[82,89] colon[89,90] ident[90,95] right-curly-bracket[95,96] right-curly-bracket[96,97] end=97
```

## parses: tree

```
Stylesheet[0,97]
  rules: AtRule[0,97] name="container" name[1,10] block[30,97]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,96] block[33,96]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,47] name="margin-left" name[34,45] value[46,47]
        value: Number[46,47] value=0 integer value[46,47]
      declarations[1]: Declaration[48,57] name="color" name[48,53] value[54,57]
        value: Ident[54,57] value="red"
      declarations[2]: Declaration[58,81] name="margin-inline-start" name[58,77] value[78,81]
        value: Dimension[78,81] name="px" value=8 integer name[79,81] value[78,79]
      declarations[3]: Declaration[82,95] name="display" name[82,89] value[90,95]
        value: Ident[90,95] value="block"
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    margin-left: 0;
    color: red;
    margin-inline-start: 8px;
    display: block;
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{color:red;margin-left:0;margin-inline-start:8px;display:block}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{margin-left:0;color:red;margin-inline-start:8px;display:block}}
```
