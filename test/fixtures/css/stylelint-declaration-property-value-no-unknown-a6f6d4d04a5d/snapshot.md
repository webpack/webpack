## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,35|27,34] semicolon[35,36] whitespace[36,37] ident[37,45] colon[45,46] whitespace[46,47] ident[47,52] semicolon[52,53] whitespace[53,54] ident[54,67] colon[67,68] whitespace[68,69] ident[69,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] whitespace[75,76] ident[76,77] whitespace[77,78] left-curly-bracket[78,79] whitespace[79,80] ident[80,85] colon[85,86] whitespace[86,87] dimension[87,90|87,88|88,90]integer semicolon[90,91] whitespace[91,92] ident[92,95] colon[95,96] whitespace[96,97] function[97,101|97,100] ident[101,106] right-parenthesis[106,107] semicolon[107,108] whitespace[108,109] right-curly-bracket[109,110] end=110
```

## parses: tree

```
Stylesheet[0,110]
  rules[0]: AtRule[0,75] name="property" name[1,9] block[16,75]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations[0]: Declaration[18,35] name="syntax" name[18,24] value[26,35]
      value: String[26,35] value="<color>" value[27,34]
    declarations[1]: Declaration[37,52] name="inherits" name[37,45] value[47,52]
      value: Ident[47,52] value="false"
    declarations[2]: Declaration[54,72] name="initial-value" name[54,67] value[69,72]
      value: Ident[69,72] value="red"
  rules[1]: QualifiedRule[76,110] block[78,110]
    prelude[0]: Ident[76,77] value="a"
    prelude[1]: Whitespace[77,78] value=" "
    declarations[0]: Declaration[80,90] name="--foo" name[80,85] value[87,90]
      value: Dimension[87,90] name="px" value=1 integer name[88,90] value[87,88]
    declarations[1]: Declaration[92,107] name="top" name[92,95] value[97,107]
      value: Function[97,107] name="var" name[97,100]
        value: Ident[101,106] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color>";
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
@property --foo{syntax:"<color>";inherits:false;initial-value:red}a{--foo:1px;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color>"; inherits: false; initial-value: red; }
a { --foo: 1px; top: var(--foo); }
```
