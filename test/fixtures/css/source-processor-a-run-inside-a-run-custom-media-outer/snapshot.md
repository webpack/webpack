## tokenizes: tokens

```
at-keyword[0,13|1,13] whitespace[13,14] ident[14,21] whitespace[21,22] left-parenthesis[22,23] ident[23,32] colon[32,33] whitespace[33,34] dimension[34,38|34,36|36,38]integer right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] at-keyword[41,47|42,47] whitespace[47,48] left-parenthesis[48,49] ident[49,56] right-parenthesis[56,57] whitespace[57,58] left-curly-bracket[58,59] whitespace[59,60] ident[60,61] whitespace[61,62] left-curly-bracket[62,63] whitespace[63,64] ident[64,74] whitespace[74,75] colon[75,76] whitespace[76,77] function[77,81|77,80] string[81,151|82,150] right-parenthesis[151,152] whitespace[152,153] right-curly-bracket[153,154] whitespace[154,155] right-curly-bracket[155,156] end=156
```

## parses: tree

```
Stylesheet[0,156]
  rules[0]: AtRule[0,39] name="custom-media" name[1,13]
    prelude[0]: Whitespace[13,14] value=" "
    prelude[1]: Ident[14,21] value="--small"
    prelude[2]: Whitespace[21,22] value=" "
    prelude[3]: SimpleBlock[22,39] value="("
      value[0]: Ident[23,32] value="max-width"
      value[1]: Colon[32,33] value=":"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Dimension[34,38] name="em" value=30 integer name[36,38] value[34,36]
  rules[1]: AtRule[41,156] name="media" name[42,47] block[58,156]
    prelude[0]: Whitespace[47,48] value=" "
    prelude[1]: SimpleBlock[48,57] value="("
      value: Ident[49,56] value="--small"
    prelude[2]: Whitespace[57,58] value=" "
    rules: QualifiedRule[60,154] block[62,154]
      prelude[0]: Ident[60,61] value="a"
      prelude[1]: Whitespace[61,62] value=" "
      declarations: Declaration[64,153] name="background" name[64,74] value[77,152]
        value: Function[77,152] name="url" name[77,80]
          value: String[81,151] value="data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27/%3E" value[82,150]
```

## prints {"mode":"beautify"}: code

```
@custom-media --small (max-width: 30em);
@media (--small) {
  a {
    background: url(
      "data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27/%3E"
    );
  }
}

```

## prints {"mode":"minify"}: code

```
@custom-media --small (width<=30em);@media (--small){a{background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'/>")}}
```

## prints {"mode":"copy"}: code

```
@custom-media --small (max-width: 30em);
@media (--small) { a { background : url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27/%3E") } }
```
