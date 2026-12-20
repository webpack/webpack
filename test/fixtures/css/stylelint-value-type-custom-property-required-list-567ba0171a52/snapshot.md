## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer semicolon[14,15] whitespace[15,16] ident[16,21] colon[21,22] whitespace[22,23] function[23,28|23,27] percentage[28,32|28,31]integer whitespace[32,33] delim[33,34] whitespace[34,35] function[35,39|35,38] ident[39,44] right-parenthesis[44,45] right-parenthesis[45,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules: QualifiedRule[0,49] block[2,49]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
    declarations[1]: Declaration[16,46] name="width" name[16,21] value[23,46]
      value: Function[23,46] name="calc" name[23,27]
        value[0]: Percentage[28,32] value=100 integer value[28,31]
        value[1]: Whitespace[32,33] value=" "
        value[2]: Delim[33,34] value="-"
        value[3]: Whitespace[34,35] value=" "
        value[4]: Function[35,45] name="var" name[35,38]
          value: Ident[39,44] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1px;
  width: calc(100% - var(--foo));
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1px;width:calc(100% - var(--foo))}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1px; width: calc(100% - var(--foo)); }
```
