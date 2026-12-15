## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,17] ident[17,22] colon[22,23] whitespace[23,24] number[24,25]integer semicolon[25,26] whitespace[26,27] ident[27,30] colon[30,31] whitespace[31,32] function[32,39|32,38] ident[39,44] whitespace[44,45] ident[45,51] comma[51,52] whitespace[52,53] ident[53,58] right-parenthesis[58,59] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[2,62]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,15] name="--foo" name[4,9] value[11,15]
      value: Dimension[11,15] name="px" value=10 integer name[13,15] value[11,13]
    declarations[1]: Declaration[17,25] name="--bar" name[17,22] value[24,25]
      value: Number[24,25] value=0 integer value[24,25]
    declarations[2]: Declaration[27,59] name="top" name[27,30] value[32,59]
      value: Function[32,59] name="anchor" name[32,38]
        value[0]: Ident[39,44] value="--bar"
        value[1]: Whitespace[44,45] value=" "
        value[2]: Ident[45,51] value="bottom"
        value[3]: Comma[51,52] value=","
        value[4]: Whitespace[52,53] value=" "
        value[5]: Ident[53,58] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 10px;
  --bar: 0;
  top: anchor(--bar bottom, --foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:10px;--bar:0;top:anchor(--bar bottom,--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 10px; --bar: 0; top: anchor(--bar bottom, --foo); }
```
