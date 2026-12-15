## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,28] colon[28,29] function[29,41|29,40] function[41,46|41,45] percentage[46,48|46,47]integer whitespace[48,49] delim[49,50] whitespace[50,51] dimension[51,54|51,52|52,54]integer right-parenthesis[54,55] comma[55,56] number[56,57]integer comma[57,58] function[58,63|58,62] percentage[63,65|63,64]integer whitespace[65,66] delim[66,67] whitespace[67,68] dimension[68,71|68,69|69,71]integer right-parenthesis[71,72] right-parenthesis[72,73] right-curly-bracket[73,74] right-curly-bracket[74,75] end=75
```

## parses: tree

```
Stylesheet[0,75]
  rules: AtRule[0,75] name="starting-style" name[1,15] block[15,75]
    rules: QualifiedRule[16,74] block[18,74]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,73] name="transform" name[19,28] value[29,73]
        value: Function[29,73] name="translate3d" name[29,40]
          value[0]: Function[41,55] name="calc" name[41,45]
            value[0]: Percentage[46,48] value=0 integer value[46,47]
            value[1]: Whitespace[48,49] value=" "
            value[2]: Delim[49,50] value="+"
            value[3]: Whitespace[50,51] value=" "
            value[4]: Dimension[51,54] name="px" value=1 integer name[52,54] value[51,52]
          value[1]: Comma[55,56] value=","
          value[2]: Number[56,57] value=0 integer value[56,57]
          value[3]: Comma[57,58] value=","
          value[4]: Function[58,72] name="calc" name[58,62]
            value[0]: Percentage[63,65] value=0 integer value[63,64]
            value[1]: Whitespace[65,66] value=" "
            value[2]: Delim[66,67] value="+"
            value[3]: Whitespace[67,68] value=" "
            value[4]: Dimension[68,71] name="px" value=2 integer name[69,71] value[68,69]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    transform: translate3d(calc(0% + 1px), 0, calc(0% + 2px));
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{transform:translate3d(1px,0,calc(0% + 2px))}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{transform:translate3d(calc(0% + 1px),0,calc(0% + 2px))}}
```
