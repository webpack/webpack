## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,15] colon[15,16] function[16,26|16,25] function[26,31|26,30] percentage[31,33|31,32]integer whitespace[33,34] delim[34,35] whitespace[35,36] dimension[36,39|36,37|37,39]integer right-parenthesis[39,40] comma[40,41] function[41,46|41,45] percentage[46,48|46,47]integer whitespace[48,49] delim[49,50] whitespace[50,51] dimension[51,54|51,52|52,54]integer right-parenthesis[54,55] right-parenthesis[55,56] right-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: QualifiedRule[0,58] block[2,58]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,57] block[5,57]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,56] name="transform" name[6,15] value[16,56]
        value: Function[16,56] name="translate" name[16,25]
          value[0]: Function[26,40] name="calc" name[26,30]
            value[0]: Percentage[31,33] value=0 integer value[31,32]
            value[1]: Whitespace[33,34] value=" "
            value[2]: Delim[34,35] value="+"
            value[3]: Whitespace[35,36] value=" "
            value[4]: Dimension[36,39] name="px" value=1 integer name[37,39] value[36,37]
          value[1]: Comma[40,41] value=","
          value[2]: Function[41,55] name="calc" name[41,45]
            value[0]: Percentage[46,48] value=0 integer value[46,47]
            value[1]: Whitespace[48,49] value=" "
            value[2]: Delim[49,50] value="-"
            value[3]: Whitespace[50,51] value=" "
            value[4]: Dimension[51,54] name="vw" value=2 integer name[52,54] value[51,52]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    transform: translate(calc(0% + 1px), calc(0% - 2vw));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{transform:translate(calc(0% + 1px),calc(0% - 2vw))}}
```
