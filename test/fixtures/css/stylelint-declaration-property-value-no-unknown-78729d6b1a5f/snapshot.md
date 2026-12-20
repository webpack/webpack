## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] dimension[11,14|11,12|12,14]integer whitespace[14,15] dimension[15,18|15,16|16,18]integer semicolon[18,19] whitespace[19,20] ident[20,27] colon[27,28] whitespace[28,29] function[29,33|29,32] ident[33,38] right-parenthesis[38,39] semicolon[39,40] whitespace[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,18] name="--foo" name[4,9] value[11,18]
      value[0]: Dimension[11,14] name="px" value=1 integer name[12,14] value[11,12]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,18] name="px" value=2 integer name[16,18] value[15,16]
    declarations[1]: Declaration[20,39] name="padding" name[20,27] value[29,39]
      value: Function[29,39] name="var" name[29,32]
        value: Ident[33,38] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 1px 2px;
  padding: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:1px 2px;padding:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 1px 2px; padding: var(--foo); }
```
