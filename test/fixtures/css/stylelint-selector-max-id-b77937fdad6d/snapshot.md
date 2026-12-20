## tokenizes: tokens

```
comment[0,49|2,47|0,2]/* whitespace[49,50] hash[50,54|51,54]# comma[54,55] whitespace[55,56] comment[56,105|58,103|56,58]/* whitespace[105,106] hash[106,110|107,110]# comma[110,111] whitespace[111,112] comment[112,161|114,159|112,114]/* whitespace[161,162] hash[162,166|163,166]# whitespace[166,167] left-curly-bracket[167,168] right-curly-bracket[168,169] end=169
```

## parses: tree

```
Stylesheet[49,169]
  rules: QualifiedRule[50,169] block[167,169]
    prelude[0]: Hash[50,54] value="foo" id name[51,54]
    prelude[1]: Comma[54,55] value=","
    prelude[2]: Whitespace[55,56] value=" "
    prelude[3]: Whitespace[105,106] value="\n"
    prelude[4]: Hash[106,110] value="bar" id name[107,110]
    prelude[5]: Comma[110,111] value=","
    prelude[6]: Whitespace[111,112] value="\n"
    prelude[7]: Whitespace[161,162] value="\n"
    prelude[8]: Hash[162,166] value="baz" id name[163,166]
    prelude[9]: Whitespace[166,167] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-max-id */
#foo, /* stylelint-disable-next-line selector-max-id */
#bar,
/* stylelint-disable-next-line selector-max-id */
#baz {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-max-id */
#foo, /* stylelint-disable-next-line selector-max-id */
#bar,
/* stylelint-disable-next-line selector-max-id */
#baz
{}
```
