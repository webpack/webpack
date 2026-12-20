## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] ident[18,24] colon[24,25] whitespace[25,26] string[26,35|27,34] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] whitespace[38,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] ident[43,48] colon[48,49] whitespace[49,50] dimension[50,53|50,51|51,53]integer semicolon[53,54] whitespace[54,55] ident[55,58] colon[58,59] whitespace[59,60] function[60,64|60,63] ident[64,69] right-parenthesis[69,70] semicolon[70,71] whitespace[71,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: AtRule[0,38] name="property" name[1,9] block[16,38]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
    declarations: Declaration[18,35] name="syntax" name[18,24] value[26,35]
      value: String[26,35] value="<color>" value[27,34]
  rules[1]: QualifiedRule[39,73] block[41,73]
    prelude[0]: Ident[39,40] value="a"
    prelude[1]: Whitespace[40,41] value=" "
    declarations[0]: Declaration[43,53] name="--foo" name[43,48] value[50,53]
      value: Dimension[50,53] name="px" value=1 integer name[51,53] value[50,51]
    declarations[1]: Declaration[55,70] name="top" name[55,58] value[60,70]
      value: Function[60,70] name="var" name[60,63]
        value: Ident[64,69] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
  syntax: "<color>";
}
a {
  --foo: 1px;
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{syntax:"<color>"}a{--foo:1px;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo { syntax: "<color>"; }
a { --foo: 1px; top: var(--foo); }
```
