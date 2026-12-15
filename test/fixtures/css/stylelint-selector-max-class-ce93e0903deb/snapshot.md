## tokenizes: tokens

```
comment[0,52|2,50|0,2]/* whitespace[52,53] delim[53,54] ident[54,57] comma[57,58] whitespace[58,59] comment[59,111|61,109|59,61]/* whitespace[111,112] delim[112,113] ident[113,116] comma[116,117] whitespace[117,118] comment[118,170|120,168|118,120]/* whitespace[170,171] delim[171,172] ident[172,175] whitespace[175,176] left-curly-bracket[176,177] right-curly-bracket[177,178] end=178
```

## parses: tree

```
Stylesheet[52,178]
  rules: QualifiedRule[53,178] block[176,178]
    prelude[0]: Delim[53,54] value="."
    prelude[1]: Ident[54,57] value="foo"
    prelude[2]: Comma[57,58] value=","
    prelude[3]: Whitespace[58,59] value=" "
    prelude[4]: Whitespace[111,112] value="\n"
    prelude[5]: Delim[112,113] value="."
    prelude[6]: Ident[113,116] value="bar"
    prelude[7]: Comma[116,117] value=","
    prelude[8]: Whitespace[117,118] value="\n"
    prelude[9]: Whitespace[170,171] value="\n"
    prelude[10]: Delim[171,172] value="."
    prelude[11]: Ident[172,175] value="foo"
    prelude[12]: Whitespace[175,176] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-max-class */
.foo, /* stylelint-disable-next-line selector-max-class */
.bar,
/* stylelint-disable-next-line selector-max-class */
.foo {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-max-class */
.foo, /* stylelint-disable-next-line selector-max-class */
.bar,
/* stylelint-disable-next-line selector-max-class */
.foo
{}
```
