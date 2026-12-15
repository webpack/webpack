## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] delim[8,9] ident[9,13] right-parenthesis[13,14] left-curly-bracket[14,15] delim[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,27] colon[27,28] function[28,38|28,37] function[38,43|38,42] percentage[43,45|43,44]integer whitespace[45,46] delim[46,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer right-parenthesis[51,52] comma[52,53] function[53,58|53,57] percentage[58,60|58,59]integer whitespace[60,61] delim[61,62] whitespace[62,63] dimension[63,66|63,64|64,66]integer right-parenthesis[66,67] right-parenthesis[67,68] right-curly-bracket[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules: AtRule[0,70] name="scope" name[1,6] block[14,70]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,14] value="("
      value[0]: Delim[8,9] value="."
      value[1]: Ident[9,13] value="card"
    rules: QualifiedRule[15,69] block[17,69]
      prelude[0]: Delim[15,16] value="."
      prelude[1]: Ident[16,17] value="a"
      declarations: Declaration[18,68] name="transform" name[18,27] value[28,68]
        value: Function[28,68] name="translate" name[28,37]
          value[0]: Function[38,52] name="calc" name[38,42]
            value[0]: Percentage[43,45] value=0 integer value[43,44]
            value[1]: Whitespace[45,46] value=" "
            value[2]: Delim[46,47] value="+"
            value[3]: Whitespace[47,48] value=" "
            value[4]: Dimension[48,51] name="px" value=1 integer name[49,51] value[48,49]
          value[1]: Comma[52,53] value=","
          value[2]: Function[53,67] name="calc" name[53,57]
            value[0]: Percentage[58,60] value=0 integer value[58,59]
            value[1]: Whitespace[60,61] value=" "
            value[2]: Delim[61,62] value="-"
            value[3]: Whitespace[62,63] value=" "
            value[4]: Dimension[63,66] name="vw" value=2 integer name[64,66] value[63,64]
```

## prints {"mode":"beautify"}: code

```
@scope (.card) {
  .a {
    transform: translate(calc(0% + 1px), calc(0% - 2vw));
  }
}

```

## prints {"mode":"minify"}: code

```
@scope(.card){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@scope(.card){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@scope (.card){.a{transform:translate(calc(0% + 1px),calc(0% - 2vw))}}
```
