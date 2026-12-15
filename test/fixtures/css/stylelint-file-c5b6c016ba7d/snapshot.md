## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,20] ident[20,26] colon[26,27] whitespace[27,28] string[28,37|29,36] semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] whitespace[40,42] colon[42,43] ident[43,47] whitespace[47,48] left-curly-bracket[48,49] whitespace[49,52] ident[52,57] colon[57,58] whitespace[58,59] ident[59,62] semicolon[62,63] whitespace[63,64] right-curly-bracket[64,65] whitespace[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules[0]: AtRule[0,40] name="property" name[1,9] block[16,40]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[20,37] name="syntax" name[20,26] value[28,37]
      value: String[28,37] value="<color>" value[29,36]
  rules[1]: QualifiedRule[42,65] block[48,65]
    prelude[0]: Colon[42,43] value=":"
    prelude[1]: Ident[43,47] value="root"
    prelude[2]: Whitespace[47,48] value=" "
    declarations: Declaration[52,62] name="--foo" name[52,57] value[59,62]
      value: Ident[59,62] value="red"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color>";
}
:root {
  --foo: red;
}
```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color>"}:root{--foo:red}
```

## prints {"mode":"copy"}: code

```
@property --foo {
  syntax: "<color>";
}

:root {
  --foo: red;
}

```
