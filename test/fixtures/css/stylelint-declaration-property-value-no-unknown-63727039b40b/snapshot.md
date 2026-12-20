## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,35|27,34] semicolon[35,36] whitespace[36,37] ident[37,45] colon[45,46] whitespace[46,47] ident[47,52] semicolon[52,53] whitespace[53,54] ident[54,67] colon[67,68] whitespace[68,69] ident[69,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] whitespace[75,76] ident[76,77] whitespace[77,78] left-curly-bracket[78,79] whitespace[79,80] ident[80,85] colon[85,86] whitespace[86,87] dimension[87,90|87,88|88,90]integer semicolon[90,91] whitespace[91,92] ident[92,97] colon[97,98] whitespace[98,99] function[99,103|99,102] ident[103,108] right-parenthesis[108,109] semicolon[109,110] whitespace[110,111] right-curly-bracket[111,112] end=112
```

## parses: tree

```
Stylesheet[0,112]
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
  rules[1]: QualifiedRule[76,112] block[78,112]
    prelude[0]: Ident[76,77] value="a"
    prelude[1]: Whitespace[77,78] value=" "
    declarations[0]: Declaration[80,90] name="--bar" name[80,85] value[87,90]
      value: Dimension[87,90] name="px" value=1 integer name[88,90] value[87,88]
    declarations[1]: Declaration[92,109] name="--foo" name[92,97] value[99,109]
      value: Function[99,109] name="var" name[99,102]
        value: Ident[103,108] value="--bar"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color>";
  inherits: false;
  initial-value: red;
}
a {
  --bar: 1px;
  --foo: var(--bar);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color>";inherits:false;initial-value:red}a{--bar:1px;--foo:var(--bar)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color>"; inherits: false; initial-value: red; }
a { --bar: 1px; --foo: var(--bar); }
```
