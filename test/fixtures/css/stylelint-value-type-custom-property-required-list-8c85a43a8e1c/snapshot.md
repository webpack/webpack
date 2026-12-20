## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer semicolon[14,15] whitespace[15,16] ident[16,22] colon[22,23] whitespace[23,24] function[24,28|24,27] ident[28,33] right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,14] name="--foo" name[4,9] value[11,14]
      value: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
    declarations[1]: Declaration[16,34] name="margin" name[16,22] value[24,34]
      value: Function[24,34] name="var" name[24,27]
        value: Ident[28,33] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1px;
  margin: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1px;margin:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1px; margin: var(--foo); }
```
