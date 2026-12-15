## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,46|27,45] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] whitespace[49,50] ident[50,51] whitespace[51,52] left-curly-bracket[52,53] whitespace[53,54] ident[54,57] colon[57,58] whitespace[58,59] function[59,63|59,62] ident[63,68] right-parenthesis[68,69] semicolon[69,70] whitespace[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: AtRule[0,49] name="property" name[1,9] block[16,49]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,46] name="syntax" name[18,24] value[26,46]
      value: String[26,46] value="<color> | <length>" value[27,45]
  rules[1]: QualifiedRule[50,72] block[52,72]
    prelude[0]: Ident[50,51] value="a"
    prelude[1]: Whitespace[51,52] value=" "
    declarations: Declaration[54,69] name="top" name[54,57] value[59,69]
      value: Function[59,69] name="var" name[59,62]
        value: Ident[63,68] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color> | <length>";
}
a {
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color> | <length>"}a{top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color> | <length>"; }
a { top: var(--foo); }
```
