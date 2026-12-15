## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,26|12,25] dimension[26,29|26,27|27,29]integer whitespace[29,30] delim[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer right-parenthesis[35,36] whitespace[36,37] function[37,51|37,50] dimension[51,54|51,52|52,54]integer whitespace[54,55] delim[55,56] whitespace[56,57] dimension[57,60|57,58|58,60]integer right-parenthesis[60,61] semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
Stylesheet[0,64]
  rules: QualifiedRule[0,64] block[2,64]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,61] name="margin" name[4,10] value[12,61]
      value[0]: Function[12,36] name="some-function" name[12,25]
        value[0]: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
        value[1]: Whitespace[29,30] value=" "
        value[2]: Delim[30,31] value="+"
        value[3]: Whitespace[31,32] value=" "
        value[4]: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
      value[1]: Whitespace[36,37] value=" "
      value[2]: Function[37,61] name="some-function" name[37,50]
        value[0]: Dimension[51,54] name="px" value=1 integer name[52,54] value[51,52]
        value[1]: Whitespace[54,55] value=" "
        value[2]: Delim[55,56] value="+"
        value[3]: Whitespace[56,57] value=" "
        value[4]: Dimension[57,60] name="px" value=1 integer name[58,60] value[57,58]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: some-function(1px + 1px) some-function(1px + 1px);
}

```

## prints {"mode":"minify"}: code

```
a{margin:some-function(1px + 1px)}
```

## prints {"mode":"copy"}: code

```
a { margin: some-function(1px + 1px) some-function(1px + 1px); }
```
