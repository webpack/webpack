## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] comma[15,16] whitespace[16,17] ident[17,22] whitespace[22,23] left-curly-bracket[23,24] whitespace[24,25] ident[25,31] colon[31,32] whitespace[32,33] string[33,42|34,41] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,46] ident[46,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,50] ident[50,55] colon[55,56] whitespace[56,57] dimension[57,60|57,58|58,60]integer semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: AtRule[0,45] name="property" name[1,9] block[23,45]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Comma[15,16] value=","
    prelude[3]: Whitespace[16,17] value=" "
    prelude[4]: Ident[17,22] value="--bar"
    prelude[5]: Whitespace[22,23] value=" "
    declarations: Declaration[25,42] name="syntax" name[25,31] value[33,42]
      value: String[33,42] value="<color>" value[34,41]
  rules[1]: QualifiedRule[46,63] block[48,63]
    prelude[0]: Ident[46,47] value="a"
    prelude[1]: Whitespace[47,48] value=" "
    declarations: Declaration[50,60] name="--bar" name[50,55] value[57,60]
      value: Dimension[57,60] name="px" value=1 integer name[58,60] value[57,58]
```

## prints {"mode":"beautify"}: code

```
@property --foo, --bar {
  syntax: "<color>";
}
a {
  --bar: 1px;
}

```

## prints {"mode":"minify"}: code

```
@property --foo,--bar{syntax:"<color>"}a{--bar:1px}
```

## prints {"mode":"copy"}: code

```
@property --foo, --bar { syntax: "<color>"; }
a { --bar: 1px; }
```
