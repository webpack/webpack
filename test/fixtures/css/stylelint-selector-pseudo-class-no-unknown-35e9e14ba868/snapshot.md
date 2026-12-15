## tokenizes: tokens

```
ident[0,3] delim[3,4] ident[4,11] colon[11,12] function[12,16|12,15] delim[16,17] colon[17,18] function[18,28|18,27] number[28,29]integer right-parenthesis[29,30] right-parenthesis[30,31] colon[31,32] function[32,36|32,35] colon[36,37] function[37,41|37,40] delim[41,42] colon[42,43] function[43,53|43,52] number[53,54]integer right-parenthesis[54,55] right-parenthesis[55,56] right-parenthesis[56,57] whitespace[57,58] left-curly-bracket[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[58,61]
    prelude[0]: Ident[0,3] value="div"
    prelude[1]: Delim[3,4] value="."
    prelude[2]: Ident[4,11] value="sidebar"
    prelude[3]: Colon[11,12] value=":"
    prelude[4]: Function[12,31] name="has" name[12,15]
      value[0]: Delim[16,17] value="*"
      value[1]: Colon[17,18] value=":"
      value[2]: Function[18,30] name="nth-child" name[18,27]
        value: Number[28,29] value=5 integer value[28,29]
    prelude[5]: Colon[31,32] value=":"
    prelude[6]: Function[32,57] name="not" name[32,35]
      value[0]: Colon[36,37] value=":"
      value[1]: Function[37,56] name="has" name[37,40]
        value[0]: Delim[41,42] value="*"
        value[1]: Colon[42,43] value=":"
        value[2]: Function[43,55] name="nth-child" name[43,52]
          value: Number[53,54] value=6 integer value[53,54]
    prelude[7]: Whitespace[57,58] value=" "
```

## prints {"mode":"beautify"}: code

```
div.sidebar:has(*:nth-child(5)):not(:has(*:nth-child(6))) {
}

```

## prints {"mode":"copy"}: code

```
div.sidebar:has(*:nth-child(5)):not(:has(*:nth-child(6))) { }
```
