## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] dimension[31,35|31,33|33,35]integer semicolon[35,36] ident[36,41] colon[41,42] function[42,47|42,46] function[47,51|47,50] ident[51,54] right-parenthesis[54,55] delim[55,56] number[56,57]integer right-parenthesis[57,58] right-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: AtRule[0,60] name="media" name[1,6] block[21,60]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,59] block[24,59]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,35] name="width" name[25,30] value[31,35]
        value: Dimension[31,35] name="px" value=10 integer name[33,35] value[31,33]
      declarations[1]: Declaration[36,58] name="width" name[36,41] value[42,58]
        value: Function[42,58] name="calc" name[42,46]
          value[0]: Function[47,55] name="var" name[47,50]
            value: Ident[51,54] value="--w"
          value[1]: Delim[55,56] value="*"
          value[2]: Number[56,57] value=2 integer value[56,57]
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    width: 10px;
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{width:10px;width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{width:10px;width:calc(var(--w)*2)}}
```
