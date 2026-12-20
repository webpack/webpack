## tokenizes: tokens

```
comment[0,53|2,51|0,2]/* whitespace[53,54] ident[54,55] whitespace[55,56] hash[56,60|57,60]# comma[60,61] whitespace[61,62] comment[62,115|64,113|62,64]/* whitespace[115,116] ident[116,117] whitespace[117,118] hash[118,122|119,122]# comma[122,123] whitespace[123,124] comment[124,177|126,175|124,126]/* whitespace[177,178] ident[178,179] whitespace[179,180] hash[180,184|181,184]# whitespace[184,185] left-curly-bracket[185,186] right-curly-bracket[186,187] end=187
```

## parses: tree

```
Stylesheet[53,187]
  rules: QualifiedRule[54,187] block[185,187]
    prelude[0]: Ident[54,55] value="a"
    prelude[1]: Whitespace[55,56] value=" "
    prelude[2]: Hash[56,60] value="foo" id name[57,60]
    prelude[3]: Comma[60,61] value=","
    prelude[4]: Whitespace[61,62] value=" "
    prelude[5]: Whitespace[115,116] value="\n"
    prelude[6]: Ident[116,117] value="a"
    prelude[7]: Whitespace[117,118] value=" "
    prelude[8]: Hash[118,122] value="bar" id name[119,122]
    prelude[9]: Comma[122,123] value=","
    prelude[10]: Whitespace[123,124] value="\n"
    prelude[11]: Whitespace[177,178] value="\n"
    prelude[12]: Ident[178,179] value="a"
    prelude[13]: Whitespace[179,180] value=" "
    prelude[14]: Hash[180,184] value="foo" id name[181,184]
    prelude[15]: Whitespace[184,185] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-id-pattern */
a #foo, /* stylelint-disable-next-line selector-id-pattern */
a #bar,
/* stylelint-disable-next-line selector-id-pattern */
  a
  #foo {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-id-pattern */
a #foo, /* stylelint-disable-next-line selector-id-pattern */
a #bar,
/* stylelint-disable-next-line selector-id-pattern */
a #foo
{}
```
