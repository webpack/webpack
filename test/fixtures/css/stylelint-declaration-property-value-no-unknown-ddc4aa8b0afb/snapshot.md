## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,45|27,44] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] whitespace[48,49] ident[49,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,53] ident[53,56] colon[56,57] whitespace[57,58] function[58,62|58,61] ident[62,67] right-parenthesis[67,68] semicolon[68,69] whitespace[69,70] right-curly-bracket[70,71] end=71
```

## parses: tree

```
Stylesheet[0,71]
  rules[0]: AtRule[0,48] name="property" name[1,9] block[16,48]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,45] name="syntax" name[18,24] value[26,45]
      value: String[26,45] value="<color> | <image>" value[27,44]
  rules[1]: QualifiedRule[49,71] block[51,71]
    prelude[0]: Ident[49,50] value="a"
    prelude[1]: Whitespace[50,51] value=" "
    declarations: Declaration[53,68] name="top" name[53,56] value[58,68]
      value: Function[58,68] name="var" name[58,61]
        value: Ident[62,67] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color> | <image>";
}
a {
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color> | <image>"}a{top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color> | <image>"; }
a { top: var(--foo); }
```
