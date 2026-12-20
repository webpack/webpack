## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] left-parenthesis[10,11] ident[11,18] colon[18,19] ident[19,23] right-parenthesis[23,24] left-curly-bracket[24,25] delim[25,26] ident[26,27] left-curly-bracket[27,28] ident[28,37] colon[37,38] function[38,48|38,47] function[48,53|48,52] percentage[53,55|53,54]integer whitespace[55,56] delim[56,57] whitespace[57,58] dimension[58,61|58,59|59,61]integer right-parenthesis[61,62] comma[62,63] function[63,68|63,67] percentage[68,70|68,69]integer whitespace[70,71] delim[71,72] whitespace[72,73] dimension[73,76|73,74|74,76]integer right-parenthesis[76,77] right-parenthesis[77,78] right-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: AtRule[0,80] name="supports" name[1,9] block[24,80]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: SimpleBlock[10,24] value="("
      value[0]: Ident[11,18] value="display"
      value[1]: Colon[18,19] value=":"
      value[2]: Ident[19,23] value="grid"
    rules: QualifiedRule[25,79] block[27,79]
      prelude[0]: Delim[25,26] value="."
      prelude[1]: Ident[26,27] value="a"
      declarations: Declaration[28,78] name="transform" name[28,37] value[38,78]
        value: Function[38,78] name="translate" name[38,47]
          value[0]: Function[48,62] name="calc" name[48,52]
            value[0]: Percentage[53,55] value=0 integer value[53,54]
            value[1]: Whitespace[55,56] value=" "
            value[2]: Delim[56,57] value="+"
            value[3]: Whitespace[57,58] value=" "
            value[4]: Dimension[58,61] name="px" value=1 integer name[59,61] value[58,59]
          value[1]: Comma[62,63] value=","
          value[2]: Function[63,77] name="calc" name[63,67]
            value[0]: Percentage[68,70] value=0 integer value[68,69]
            value[1]: Whitespace[70,71] value=" "
            value[2]: Delim[71,72] value="-"
            value[3]: Whitespace[72,73] value=" "
            value[4]: Dimension[73,76] name="vw" value=2 integer name[74,76] value[73,74]
```

## prints {"mode":"beautify"}: code

```
@supports (display: grid) {
  .a {
    transform: translate(calc(0% + 1px), calc(0% - 2vw));
  }
}

```

## prints {"mode":"minify"}: code

```
@supports(display:grid){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@supports(display:grid){.a{transform:translate(1px,-2vw)}}
```

## prints {"mode":"copy"}: code

```
@supports (display:grid){.a{transform:translate(calc(0% + 1px),calc(0% - 2vw))}}
```
