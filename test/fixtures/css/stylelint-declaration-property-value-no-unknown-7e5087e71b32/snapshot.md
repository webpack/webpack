## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,46|27,45] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] whitespace[49,50] ident[50,51] whitespace[51,52] left-curly-bracket[52,53] whitespace[53,54] ident[54,59] colon[59,60] whitespace[60,61] ident[61,64] semicolon[64,65] whitespace[65,66] ident[66,69] colon[69,70] whitespace[70,71] function[71,75|71,74] ident[75,80] right-parenthesis[80,81] semicolon[81,82] whitespace[82,83] right-curly-bracket[83,84] end=84
```

## parses: tree

```
Stylesheet[0,84]
  rules[0]: AtRule[0,49] name="property" name[1,9] block[16,49]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,46] name="syntax" name[18,24] value[26,46]
      value: String[26,46] value="<color> | <length>" value[27,45]
  rules[1]: QualifiedRule[50,84] block[52,84]
    prelude[0]: Ident[50,51] value="a"
    prelude[1]: Whitespace[51,52] value=" "
    declarations[0]: Declaration[54,64] name="--foo" name[54,59] value[61,64]
      value: Ident[61,64] value="red"
    declarations[1]: Declaration[66,81] name="top" name[66,69] value[71,81]
      value: Function[71,81] name="var" name[71,74]
        value: Ident[75,80] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color> | <length>";
}
a {
  --foo: red;
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color> | <length>"}a{--foo:red;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color> | <length>"; }
a { --foo: red; top: var(--foo); }
```
