## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,20] colon[20,21] function[21,31|21,30] function[31,36|31,35] percentage[36,38|36,37]integer whitespace[38,39] delim[39,40] whitespace[40,41] dimension[41,44|41,42|42,44]integer right-parenthesis[44,45] comma[45,46] function[46,51|46,50] percentage[51,53|51,52]integer whitespace[53,54] delim[54,55] whitespace[55,56] dimension[56,59|56,57|57,59]integer right-parenthesis[59,60] right-parenthesis[60,61] right-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[2,63]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,62] block[10,62]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,61] name="transform" name[11,20] value[21,61]
        value: Function[21,61] name="translate" name[21,30]
          value[0]: Function[31,45] name="calc" name[31,35]
            value[0]: Percentage[36,38] value=0 integer value[36,37]
            value[1]: Whitespace[38,39] value=" "
            value[2]: Delim[39,40] value="+"
            value[3]: Whitespace[40,41] value=" "
            value[4]: Dimension[41,44] name="px" value=1 integer name[42,44] value[41,42]
          value[1]: Comma[45,46] value=","
          value[2]: Function[46,60] name="calc" name[46,50]
            value[0]: Percentage[51,53] value=0 integer value[51,52]
            value[1]: Whitespace[53,54] value=" "
            value[2]: Delim[54,55] value="-"
            value[3]: Whitespace[55,56] value=" "
            value[4]: Dimension[56,59] name="vw" value=2 integer name[57,59] value[56,57]
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    transform: translate(calc(0% + 1px), calc(0% - 2vw));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{transform:translate(calc(0% + 1px),calc(0% - 2vw))}}
```
