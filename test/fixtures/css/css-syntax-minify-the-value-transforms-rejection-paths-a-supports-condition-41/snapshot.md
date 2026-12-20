## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,12|2,11] dimension[12,14|12,13|13,14]integer number[14,16]integer right-parenthesis[16,17] left-square-bracket[17,18] ident[18,22] delim[22,23] string[23,26|24,25] right-square-bracket[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[27,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,17] name="NTH-CHILD" name[2,11]
      value[0]: Dimension[12,14] name="n" value=2 integer name[13,14] value[12,13]
      value[1]: Number[14,16] value=1 integer value[14,16]
    prelude[3]: SimpleBlock[17,27] value="["
      value[0]: Ident[18,22] value="href"
      value[1]: Delim[22,23] value="="
      value[2]: String[23,26] value="x" value[24,25]
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
a:nth-child(2n + 1)[href="x"] {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a:nth-child(odd)[href=x]{color:red}
```

## prints {"mode":"copy"}: code

```
a:NTH-CHILD(2n+1)[href="x"]{color:red}
```
