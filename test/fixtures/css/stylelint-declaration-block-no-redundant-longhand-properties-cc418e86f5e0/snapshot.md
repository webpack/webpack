## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,5] ident[5,17] colon[17,18] whitespace[18,19] ident[19,23] whitespace[23,24] ident[24,28] whitespace[28,29] ident[29,33] whitespace[33,34] ident[34,38] whitespace[38,39] ident[39,43] whitespace[43,44] ident[44,48] whitespace[48,49] ident[49,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[5,53] name="font-variant" name[5,17] value[19,53]
      value[0]: Ident[19,23] value="foo1"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Ident[24,28] value="foo2"
      value[3]: Whitespace[28,29] value=" "
      value[4]: Ident[29,33] value="foo3"
      value[5]: Whitespace[33,34] value=" "
      value[6]: Ident[34,38] value="foo4"
      value[7]: Whitespace[38,39] value=" "
      value[8]: Ident[39,43] value="foo5"
      value[9]: Whitespace[43,44] value=" "
      value[10]: Ident[44,48] value="foo6"
      value[11]: Whitespace[48,49] value=" "
      value[12]: Ident[49,53] value="foo7"
```

## prints {"mode":"beautify"}: code

```
a {
  font-variant: foo1 foo2 foo3 foo4 foo5 foo6 foo7;
}

```

## prints {"mode":"minify"}: code

```
a{font-variant:foo1 foo2 foo3 foo4 foo5 foo6 foo7}
```

## prints {"mode":"copy"}: code

```
a {
	font-variant: foo1 foo2 foo3 foo4 foo5 foo6 foo7;
}
```
