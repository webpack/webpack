## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,32|27,31] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,45] colon[45,46] whitespace[46,47] function[47,51|47,50] ident[51,56] right-parenthesis[56,57] semicolon[57,58] whitespace[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules[0]: AtRule[0,35] name="property" name[1,9] block[16,35]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,32] name="syntax" name[18,24] value[26,32]
      value: String[26,32] value="auto" value[27,31]
  rules[1]: QualifiedRule[36,60] block[38,60]
    prelude[0]: Ident[36,37] value="a"
    prelude[1]: Whitespace[37,38] value=" "
    declarations: Declaration[40,57] name="color" name[40,45] value[47,57]
      value: Function[47,57] name="var" name[47,50]
        value: Ident[51,56] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "auto";
}
a {
  color: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"auto"}a{color:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "auto"; }
a { color: var(--foo); }
```
