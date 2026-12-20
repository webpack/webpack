## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] comma[15,16] whitespace[16,17] ident[17,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,31] colon[31,32] whitespace[32,33] string[33,42|34,41] semicolon[42,43] whitespace[43,44] ident[44,52] colon[52,53] whitespace[53,54] ident[54,59] semicolon[59,60] whitespace[60,61] ident[61,74] colon[74,75] whitespace[75,76] hash[76,80|77,80]# semicolon[80,81] whitespace[81,82] right-curly-bracket[82,83] whitespace[83,84] ident[84,85] whitespace[85,86] left-curly-bracket[86,87] whitespace[87,88] ident[88,93] colon[93,94] whitespace[94,95] function[95,99|95,98] ident[99,104] right-parenthesis[104,105] semicolon[105,106] whitespace[106,107] right-curly-bracket[107,108] end=108
```

## parses: tree

```
Stylesheet[0,108]
  rules[0]: AtRule[0,83] name="property" name[1,9] block[23,83]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Comma[15,16] value=","
    prelude[3]: Whitespace[16,17] value=" "
    prelude[4]: Ident[17,22] value="--bar"
    prelude[5]: Whitespace[22,23] value=" "
    declarations[0]: Declaration[25,42] name="syntax" name[25,31] value[33,42]
      value: String[33,42] value="<color>" value[34,41]
    declarations[1]: Declaration[44,59] name="inherits" name[44,52] value[54,59]
      value: Ident[54,59] value="false"
    declarations[2]: Declaration[61,80] name="initial-value" name[61,74] value[76,80]
      value: Hash[76,80] value="f00" id name[77,80]
  rules[1]: QualifiedRule[84,108] block[86,108]
    prelude[0]: Ident[84,85] value="a"
    prelude[1]: Whitespace[85,86] value=" "
    declarations: Declaration[88,105] name="color" name[88,93] value[95,105]
      value: Function[95,105] name="var" name[95,98]
        value: Ident[99,104] value="--bar"
```

## prints {"mode":"beautify"}: code

```
@property --foo, --bar {
  syntax: "<color>";
  inherits: false;
  initial-value: #f00;
}
a {
  color: var(--bar);
}

```

## prints {"mode":"minify"}: code

```
@property --foo,--bar{syntax:"<color>";inherits:false;initial-value:#f00}a{color:var(--bar)}
```

## prints {"mode":"copy"}: code

```
@property --foo, --bar { syntax: "<color>"; inherits: false; initial-value: #f00; }
a { color: var(--bar); }
```
