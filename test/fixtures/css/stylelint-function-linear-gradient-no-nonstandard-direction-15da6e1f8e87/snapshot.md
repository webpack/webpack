## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,43|19,42] ident[43,46] comma[46,47] whitespace[47,48] hash[48,52|49,52]# comma[52,53] whitespace[53,54] hash[54,58|55,58] right-parenthesis[58,59] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[5,62]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,59] name="background" name[7,17] value[19,59]
      value: Function[19,59] name="-webkit-linear-gradient" name[19,42]
        value[0]: Ident[43,46] value="top"
        value[1]: Comma[46,47] value=","
        value[2]: Whitespace[47,48] value=" "
        value[3]: Hash[48,52] value="fff" id name[49,52]
        value[4]: Comma[52,53] value=","
        value[5]: Whitespace[53,54] value=" "
        value[6]: Hash[54,58] value="000" name[55,58]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: -webkit-linear-gradient(top, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:-webkit-linear-gradient(top,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: -webkit-linear-gradient(top, #fff, #000); }
```
