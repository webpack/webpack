## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,34|27,33] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] ident[42,47] colon[47,48] whitespace[48,49] dimension[49,52|49,50|50,52]integer semicolon[52,53] whitespace[53,54] ident[54,57] colon[57,58] whitespace[58,59] function[59,63|59,62] ident[63,68] right-parenthesis[68,69] semicolon[69,70] whitespace[70,71] right-curly-bracket[71,72] end=72
```

## parses: tree

```
Stylesheet[0,72]
  rules[0]: AtRule[0,37] name="property" name[1,9] block[16,37]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,34] name="syntax" name[18,24] value[26,34]
      value: String[26,34] value="<color" value[27,33]
  rules[1]: QualifiedRule[38,72] block[40,72]
    prelude[0]: Ident[38,39] value="a"
    prelude[1]: Whitespace[39,40] value=" "
    declarations[0]: Declaration[42,52] name="--foo" name[42,47] value[49,52]
      value: Dimension[49,52] name="px" value=1 integer name[50,52] value[49,50]
    declarations[1]: Declaration[54,69] name="top" name[54,57] value[59,69]
      value: Function[59,69] name="var" name[59,62]
        value: Ident[63,68] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color";
}
a {
  --foo: 1px;
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color"}a{--foo:1px;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color"; }
a { --foo: 1px; top: var(--foo); }
```
