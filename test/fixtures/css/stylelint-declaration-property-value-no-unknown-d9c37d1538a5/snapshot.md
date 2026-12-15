## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,35|27,34] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,46] colon[46,47] whitespace[47,48] function[48,52|48,51] ident[52,57] right-parenthesis[57,58] semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules[0]: AtRule[0,38] name="property" name[1,9] block[16,38]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,35] name="syntax" name[18,24] value[26,35]
      value: String[26,35] value="<color>" value[27,34]
  rules[1]: QualifiedRule[39,61] block[41,61]
    prelude[0]: Ident[39,40] value="a"
    prelude[1]: Whitespace[40,41] value=" "
    declarations: Declaration[43,58] name="top" name[43,46] value[48,58]
      value: Function[48,58] name="var" name[48,51]
        value: Ident[52,57] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color>";
}
a {
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color>"}a{top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color>"; }
a { top: var(--foo); }
```
