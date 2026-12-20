## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] function[31,36|31,35] function[36,40|36,39] ident[40,43] right-parenthesis[43,44] delim[44,45] number[45,46]integer right-parenthesis[46,47] right-curly-bracket[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: AtRule[0,49] name="media" name[1,6] block[21,49]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,48] block[24,48]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations: Declaration[25,47] name="width" name[25,30] value[31,47]
        value: Function[31,47] name="calc" name[31,35]
          value[0]: Function[36,44] name="var" name[36,39]
            value: Ident[40,43] value="--w"
          value[1]: Delim[44,45] value="*"
          value[2]: Number[45,46] value=2 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    width: calc(var(--w) * 2);
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{width:calc(var(--w)*2)}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{width:calc(var(--w)*2)}}
```
