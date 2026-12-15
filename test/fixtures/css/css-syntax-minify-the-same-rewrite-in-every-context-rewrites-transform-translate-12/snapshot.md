## tokenizes: tokens

```
at-keyword[0,15|1,15] left-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,28] colon[28,29] function[29,39|29,38] function[39,44|39,43] percentage[44,46|44,45]integer whitespace[46,47] delim[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer right-parenthesis[52,53] comma[53,54] function[54,59|54,58] percentage[59,61|59,60]integer whitespace[61,62] delim[62,63] whitespace[63,64] dimension[64,67|64,65|65,67]integer right-parenthesis[67,68] right-parenthesis[68,69] right-curly-bracket[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules: AtRule[0,71] name="starting-style" name[1,15] block[15,71]
    rules: QualifiedRule[16,70] block[18,70]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="a"
      declarations: Declaration[19,69] name="transform" name[19,28] value[29,69]
        value: Function[29,69] name="translate" name[29,38]
          value[0]: Function[39,53] name="calc" name[39,43]
            value[0]: Percentage[44,46] value=0 integer value[44,45]
            value[1]: Whitespace[46,47] value=" "
            value[2]: Delim[47,48] value="+"
            value[3]: Whitespace[48,49] value=" "
            value[4]: Dimension[49,52] name="px" value=1 integer name[50,52] value[49,50]
          value[1]: Comma[53,54] value=","
          value[2]: Function[54,68] name="calc" name[54,58]
            value[0]: Percentage[59,61] value=0 integer value[59,60]
            value[1]: Whitespace[61,62] value=" "
            value[2]: Delim[62,63] value="-"
            value[3]: Whitespace[63,64] value=" "
            value[4]: Dimension[64,67] name="vw" value=2 integer name[65,67] value[64,65]
```

## prints {"mode":"beautify"}: code

```
@starting-style {
  .a {
    transform: translate(calc(0% + 1px), calc(0% - 2vw));
  }
}

```

## prints {"mode":"minify"}: code

```
@starting-style{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@starting-style{.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@starting-style{.a{transform:translate(calc(0% + 1px),calc(0% - 2vw))}}
```
