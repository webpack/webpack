## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] dimension[40,44|40,42|42,44]integer semicolon[44,45] ident[45,50] colon[50,51] function[51,56|51,55] function[56,60|56,59] ident[60,63] right-parenthesis[63,64] delim[64,65] number[65,66]integer right-parenthesis[66,67] right-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: AtRule[0,69] name="container" name[1,10] block[30,69]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,68] block[33,68]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,44] name="width" name[34,39] value[40,44]
        value: Dimension[40,44] name="px" value=10 integer name[42,44] value[40,42]
      declarations[1]: Declaration[45,67] name="width" name[45,50] value[51,67]
        value: Function[51,67] name="calc" name[51,55]
          value[0]: Function[56,64] name="var" name[56,59]
            value: Ident[60,63] value="--w"
          value[1]: Delim[64,65] value="*"
          value[2]: Number[65,66] value=2 integer value[65,66]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    width: 10px;
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{width:10px;width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{width:10px;width:calc(var(--w)*2)}}
```
