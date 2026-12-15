## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] dimension[15,18|15,16|16,18]integer semicolon[18,19] whitespace[19,20] ident[20,23] colon[23,24] whitespace[24,25] function[25,29|25,28] ident[29,34] right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,18] name="--foo" name[4,9] value[11,18]
      value[0]: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,18] name="px" value=2 integer name[16,18] value[15,16]
    declarations[1]: Declaration[20,35] name="top" name[20,23] value[25,35]
      value: Function[25,35] name="var" name[25,28]
        value: Ident[29,34] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1px 2px;
  top: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1px 2px;top:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1px 2px; top: var(--foo); }
```
