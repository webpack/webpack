## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] function[40,45|40,44] function[45,49|45,48] ident[49,52] right-parenthesis[52,53] delim[53,54] number[54,55]integer right-parenthesis[55,56] right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="container" name[1,10] block[30,58]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,57] block[33,57]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations: Declaration[34,56] name="width" name[34,39] value[40,56]
        value: Function[40,56] name="calc" name[40,44]
          value[0]: Function[45,53] name="var" name[45,48]
            value: Ident[49,52] value="--w"
          value[1]: Delim[53,54] value="*"
          value[2]: Number[54,55] value=2 integer value[54,55]
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{width:calc(var(--w)*2)}}
```
