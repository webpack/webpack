## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,46|27,45] semicolon[46,47] whitespace[47,48] ident[48,56] colon[56,57] whitespace[57,58] ident[58,63] semicolon[63,64] whitespace[64,65] ident[65,78] colon[78,79] whitespace[79,80] ident[80,83] semicolon[83,84] whitespace[84,85] right-curly-bracket[85,86] whitespace[86,87] ident[87,88] whitespace[88,89] left-curly-bracket[89,90] whitespace[90,91] ident[91,96] colon[96,97] whitespace[97,98] dimension[98,101|98,99|99,101]integer semicolon[101,102] whitespace[102,103] ident[103,106] colon[106,107] whitespace[107,108] function[108,112|108,111] ident[112,117] right-parenthesis[117,118] semicolon[118,119] whitespace[119,120] right-curly-bracket[120,121] end=121
```

## parses: tree

```
Stylesheet[0,121]
  rules[0]: AtRule[0,86] name="property" name[1,9] block[16,86]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations[0]: Declaration[18,46] name="syntax" name[18,24] value[26,46]
      value: String[26,46] value="<color> | <length>" value[27,45]
    declarations[1]: Declaration[48,63] name="inherits" name[48,56] value[58,63]
      value: Ident[58,63] value="false"
    declarations[2]: Declaration[65,83] name="initial-value" name[65,78] value[80,83]
      value: Ident[80,83] value="red"
  rules[1]: QualifiedRule[87,121] block[89,121]
    prelude[0]: Ident[87,88] value="a"
    prelude[1]: Whitespace[88,89] value=" "
    declarations[0]: Declaration[91,101] name="--foo" name[91,96] value[98,101]
      value: Dimension[98,101] name="px" value=1 integer name[99,101] value[98,99]
    declarations[1]: Declaration[103,118] name="top" name[103,106] value[108,118]
      value: Function[108,118] name="var" name[108,111]
        value: Ident[112,117] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color> | <length>";
  inherits: false;
  initial-value: red;
}
a {
  --foo: 1px;
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color> | <length>";inherits:false;initial-value:red}a{--foo:1px;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color> | <length>"; inherits: false; initial-value: red; }
a { --foo: 1px; top: var(--foo); }
```
