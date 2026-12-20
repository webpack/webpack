## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,17] colon[17,18] whitespace[18,19] function[19,35|19,34] ident[35,37] whitespace[37,38] ident[38,41] comma[41,42] whitespace[42,43] hash[43,47|44,47]# comma[47,48] whitespace[48,49] hash[49,53|50,53] right-parenthesis[53,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[5,57]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,54] name="background" name[7,17] value[19,54]
      value: Function[19,54] name="lInEaR-gRaDiEnT" name[19,34]
        value[0]: Ident[35,37] value="to"
        value[1]: Whitespace[37,38] value=" "
        value[2]: Ident[38,41] value="top"
        value[3]: Comma[41,42] value=","
        value[4]: Whitespace[42,43] value=" "
        value[5]: Hash[43,47] value="fff" id name[44,47]
        value[6]: Comma[47,48] value=","
        value[7]: Whitespace[48,49] value=" "
        value[8]: Hash[49,53] value="000" name[50,53]
```

## prints {"mode":"beautify"}: code

```
.foo {
  background: linear-gradient(to top, #fff, #000);
}

```

## prints {"mode":"minify"}: code

```
.foo{background:linear-gradient(#000,#fff)}
```

## prints {"mode":"copy"}: code

```
.foo { background: lInEaR-gRaDiEnT(to top, #fff, #000); }
```
