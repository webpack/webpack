## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,8] ident[8,13] colon[13,14] whitespace[14,15] function[15,19|15,18] ident[19,24] comma[24,25] right-parenthesis[25,26] semicolon[26,27] whitespace[27,30] ident[30,35] colon[35,36] whitespace[36,37] function[37,41|37,40] ident[41,46] whitespace[46,51] comma[51,52] right-parenthesis[52,53] semicolon[53,54] whitespace[54,57] ident[57,62] colon[62,63] whitespace[63,64] function[64,68|64,67] ident[68,73] whitespace[73,78] comma[78,79] whitespace[79,83] right-parenthesis[83,84] semicolon[84,85] whitespace[85,88] ident[88,93] colon[93,94] whitespace[94,95] function[95,99|95,98] ident[99,104] comma[104,105] right-parenthesis[105,106] semicolon[106,107] whitespace[107,109] ident[109,114] colon[114,115] whitespace[115,116] function[116,120|116,119] whitespace[120,123] ident[123,129] comma[129,130] whitespace[130,131] ident[131,137] whitespace[137,141] comma[141,142] whitespace[142,143] right-parenthesis[143,144] semicolon[144,145] whitespace[145,146] right-curly-bracket[146,147] whitespace[147,148] end=148
```

## parses: tree

```
Stylesheet[0,148]
  rules: QualifiedRule[0,147] block[5,147]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations[0]: Declaration[8,26] name="--bar" name[8,13] value[15,26]
      value: Function[15,26] name="var" name[15,18]
        value[0]: Ident[19,24] value="--baz"
        value[1]: Comma[24,25] value=","
    declarations[1]: Declaration[30,53] name="--bar" name[30,35] value[37,53]
      value: Function[37,53] name="var" name[37,40]
        value[0]: Ident[41,46] value="--baz"
        value[1]: Whitespace[46,51] value="     "
        value[2]: Comma[51,52] value=","
    declarations[2]: Declaration[57,84] name="--bar" name[57,62] value[64,84]
      value: Function[64,84] name="var" name[64,67]
        value[0]: Ident[68,73] value="--baz"
        value[1]: Whitespace[73,78] value="     "
        value[2]: Comma[78,79] value=","
        value[3]: Whitespace[79,83] value="    "
    declarations[3]: Declaration[88,106] name="--bar" name[88,93] value[95,106]
      value: Function[95,106] name="var" name[95,98]
        value[0]: Ident[99,104] value="--baz"
        value[1]: Comma[104,105] value=","
    declarations[4]: Declaration[109,144] name="--bar" name[109,114] value[116,144]
      value: Function[116,144] name="var" name[116,119]
        value[0]: Whitespace[120,123] value="   "
        value[1]: Ident[123,129] value="--baz1"
        value[2]: Comma[129,130] value=","
        value[3]: Whitespace[130,131] value=" "
        value[4]: Ident[131,137] value="--baz2"
        value[5]: Whitespace[137,141] value="    "
        value[6]: Comma[141,142] value=","
        value[7]: Whitespace[142,143] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  --bar: var(--baz,);
  --bar: var(--baz     ,);
  --bar: var(--baz     ,    );
  --bar: var(--baz,);
  --bar: var(   --baz1, --baz2    , );
}
```

## prints {"mode":"minify"}: code

```
.foo{--bar:var(--baz1,--baz2,)}
```

## prints {"mode":"copy"}: code

```
.foo {
	--bar: var(--baz,);
  --bar: var(--baz     ,);
  --bar: var(--baz     ,    );
  --bar: var(--baz,);
	--bar: var(   --baz1, --baz2    , );
}

```
