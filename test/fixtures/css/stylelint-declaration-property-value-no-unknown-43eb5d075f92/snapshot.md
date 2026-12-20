## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,42|27,41] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,46] ident[46,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,50] ident[50,55] colon[55,56] whitespace[56,57] function[57,61|57,60] ident[61,66] right-parenthesis[66,67] semicolon[67,68] whitespace[68,69] right-curly-bracket[69,70] end=70
```

## parses: tree

```
Stylesheet[0,70]
  rules[0]: AtRule[0,45] name="property" name[1,9] block[16,45]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,42] name="syntax" name[18,24] value[26,42]
      value: String[26,42] value="<custom-ident>" value[27,41]
  rules[1]: QualifiedRule[46,70] block[48,70]
    prelude[0]: Ident[46,47] value="a"
    prelude[1]: Whitespace[47,48] value=" "
    declarations: Declaration[50,67] name="color" name[50,55] value[57,67]
      value: Function[57,67] name="var" name[57,60]
        value: Ident[61,66] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<custom-ident>";
}
a {
  color: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<custom-ident>"}a{color:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<custom-ident>"; }
a { color: var(--foo); }
```
