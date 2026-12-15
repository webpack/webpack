## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] number[24,25]integer semicolon[25,26] whitespace[26,27] ident[27,32] colon[32,33] whitespace[33,34] function[34,46|34,45] ident[46,51] whitespace[51,52] ident[52,57] comma[57,58] whitespace[58,59] ident[59,64] right-parenthesis[64,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: QualifiedRule[0,68] block[2,68]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="--foo" name[4,9] value[11,15]
      value: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
    declarations[1]: Declaration[17,25] name="--bar" name[17,22] value[24,25]
      value: Number[24,25] value=0 integer value[24,25]
    declarations[2]: Declaration[27,65] name="width" name[27,32] value[34,65]
      value: Function[34,65] name="anchor-size" name[34,45]
        value[0]: Ident[46,51] value="--bar"
        value[1]: Whitespace[51,52] value=" "
        value[2]: Ident[52,57] value="width"
        value[3]: Comma[57,58] value=","
        value[4]: Whitespace[58,59] value=" "
        value[5]: Ident[59,64] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 10px;
  --bar: 0;
  width: anchor-size(--bar width, --foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:10px;--bar:0;width:anchor-size(--bar width,--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 10px; --bar: 0; width: anchor-size(--bar width, --foo); }
```
