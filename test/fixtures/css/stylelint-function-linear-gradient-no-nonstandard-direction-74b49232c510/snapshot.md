## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] whitespace[35,36] ident[36,38] whitespace[38,39] ident[39,42] whitespace[42,43] ident[43,47] comma[47,48] whitespace[48,49] hash[49,53|50,53]# comma[53,54] whitespace[54,55] hash[55,59|56,59] right-parenthesis[59,60] semicolon[60,61] whitespace[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[5,63]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,60] name="background" name[7,17] value[19,60]
      value: Function[19,60] name="linear-gradient" name[19,34]
        value[0]: Whitespace[35,36] value=" "
        value[1]: Ident[36,38] value="to"
        value[2]: Whitespace[38,39] value=" "
        value[3]: Ident[39,42] value="top"
        value[4]: Whitespace[42,43] value=" "
        value[5]: Ident[43,47] value="left"
        value[6]: Comma[47,48] value=","
        value[7]: Whitespace[48,49] value=" "
        value[8]: Hash[49,53] value="fff" id name[50,53]
        value[9]: Comma[53,54] value=","
        value[10]: Whitespace[54,55] value=" "
        value[11]: Hash[55,59] value="000" name[56,59]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(to top left, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(to top left,#fff,#000)}
```

## prints {"mode":"copy"}: code

```
.foo { background: linear-gradient( to top left, #fff, #000); }
```
