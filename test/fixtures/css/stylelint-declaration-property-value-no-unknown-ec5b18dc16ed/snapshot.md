## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,36|27,35] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] ident[40,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] ident[44,47] colon[47,48] whitespace[48,49] function[49,53|49,52] ident[53,58] right-parenthesis[58,59] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules[0]: AtRule[0,39] name="property" name[1,9] block[16,39]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,36] name="syntax" name[18,24] value[26,36]
      value: String[26,36] value="<color>+" value[27,35]
  rules[1]: QualifiedRule[40,62] block[42,62]
    prelude[0]: Ident[40,41] value="a"
    prelude[1]: Whitespace[41,42] value=" "
    declarations: Declaration[44,59] name="top" name[44,47] value[49,59]
      value: Function[49,59] name="var" name[49,52]
        value: Ident[53,58] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color>+";
}
a {
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color>+"}a{top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color>+"; }
a { top: var(--foo); }
```
