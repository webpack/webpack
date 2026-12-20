## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] function[35,45|35,44] function[45,50|45,49] percentage[50,52|50,51]integer whitespace[52,53] delim[53,54] whitespace[54,55] dimension[55,58|55,56|56,58]integer right-parenthesis[58,59] comma[59,60] function[60,65|60,64] percentage[65,67|65,66]integer whitespace[67,68] delim[68,69] whitespace[69,70] dimension[70,73|70,71|71,73]integer right-parenthesis[73,74] right-parenthesis[74,75] right-curly-bracket[75,76] right-curly-bracket[76,77] end=77
```

## parses: tree

```
Stylesheet[0,77]
  rules: AtRule[0,77] name="media" name[1,6] block[21,77]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,76] block[24,76]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations: Declaration[25,75] name="transform" name[25,34] value[35,75]
        value: Function[35,75] name="translate" name[35,44]
          value[0]: Function[45,59] name="calc" name[45,49]
            value[0]: Percentage[50,52] value=0 integer value[50,51]
            value[1]: Whitespace[52,53] value=" "
            value[2]: Delim[53,54] value="+"
            value[3]: Whitespace[54,55] value=" "
            value[4]: Dimension[55,58] name="px" value=1 integer name[56,58] value[55,56]
          value[1]: Comma[59,60] value=","
          value[2]: Function[60,74] name="calc" name[60,64]
            value[0]: Percentage[65,67] value=0 integer value[65,66]
            value[1]: Whitespace[67,68] value=" "
            value[2]: Delim[68,69] value="-"
            value[3]: Whitespace[69,70] value=" "
            value[4]: Dimension[70,73] name="vw" value=2 integer name[71,73] value[70,71]
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    transform: translate(calc(0% + 1px), calc(0% - 2vw));
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{transform:translate(calc(0% + 1px),calc(0% - 2vw))}}
```
