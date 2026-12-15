## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,36|27,35] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] at-keyword[40,49|41,49] whitespace[49,50] ident[50,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,64] colon[64,65] whitespace[65,66] string[66,75|67,74] semicolon[75,76] whitespace[76,77] right-curly-bracket[77,78] whitespace[78,79] ident[79,80] whitespace[80,81] left-curly-bracket[81,82] whitespace[82,83] ident[83,88] colon[88,89] whitespace[89,90] function[90,94|90,93] ident[94,99] right-parenthesis[99,100] semicolon[100,101] whitespace[101,102] right-curly-bracket[102,103] end=103
```

## parses: tree

```
Stylesheet[0,103]
  rules[0]: AtRule[0,39] name="property" name[1,9] block[16,39]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,36] name="syntax" name[18,24] value[26,36]
      value: String[26,36] value="<length>" value[27,35]
  rules[1]: AtRule[40,78] name="property" name[41,49] block[56,78]
    prelude[0]: Whitespace[49,50] value=" "
    prelude[1]: Ident[50,55] value="--bar"
    prelude[2]: Whitespace[55,56] value=" "
    declarations: Declaration[58,75] name="syntax" name[58,64] value[66,75]
      value: String[66,75] value="<color>" value[67,74]
  rules[2]: QualifiedRule[79,103] block[81,103]
    prelude[0]: Ident[79,80] value="a"
    prelude[1]: Whitespace[80,81] value=" "
    declarations: Declaration[83,100] name="--bar" name[83,88] value[90,100]
      value: Function[90,100] name="var" name[90,93]
        value: Ident[94,99] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<length>";
}
@property --bar {
  syntax: "<color>";
}
a {
  --bar: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<length>"}@property --bar{syntax:"<color>"}a{--bar:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<length>"; }
@property --bar { syntax: "<color>"; }
a { --bar: var(--foo); }
```
