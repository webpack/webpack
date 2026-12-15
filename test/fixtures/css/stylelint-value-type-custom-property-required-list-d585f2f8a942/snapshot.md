## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer semicolon[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] ident[23,26] semicolon[26,27] whitespace[27,28] ident[28,33] colon[33,34] whitespace[34,35] function[35,39|35,38] ident[39,44] right-parenthesis[44,45] semicolon[45,46] whitespace[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[2,48]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
    declarations[1]: Declaration[16,26] name="--foo" name[16,21] value[23,26]
      value: Ident[23,26] value="red"
    declarations[2]: Declaration[28,45] name="color" name[28,33] value[35,45]
      value: Function[35,45] name="var" name[35,38]
        value: Ident[39,44] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1px;
  --foo: red;
  color: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:red;color:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1px; --foo: red; color: var(--foo); }
```
