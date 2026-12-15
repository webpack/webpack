## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,35|27,34] semicolon[35,36] whitespace[36,37] ident[37,45] colon[45,46] whitespace[46,47] ident[47,52] semicolon[52,53] whitespace[53,54] ident[54,67] colon[67,68] whitespace[68,69] ident[69,72] semicolon[72,73] whitespace[73,74] right-curly-bracket[74,75] whitespace[75,76] ident[76,77] whitespace[77,78] left-curly-bracket[78,79] whitespace[79,80] ident[80,85] colon[85,86] whitespace[86,87] semicolon[87,88] whitespace[88,89] ident[89,92] colon[92,93] whitespace[93,94] function[94,98|94,97] ident[98,103] right-parenthesis[103,104] semicolon[104,105] whitespace[105,106] right-curly-bracket[106,107] end=107
```

## parses: tree

```
Stylesheet[0,107]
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
  rules[1]: QualifiedRule[76,107] block[78,107]
    prelude[0]: Ident[76,77] value="a"
    prelude[1]: Whitespace[77,78] value=" "
    declarations[0]: Declaration[80,87] name="--foo" name[80,85]
    declarations[1]: Declaration[89,104] name="top" name[89,92] value[94,104]
      value: Function[94,104] name="var" name[94,97]
        value: Ident[98,103] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color>";
  inherits: false;
  initial-value: red;
}
a {
  --foo: ;
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color>";inherits:false;initial-value:red}a{--foo:;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color>"; inherits: false; initial-value: red; }
a { --foo: ; top: var(--foo); }
```
