## tokenizes: tokens

```
dimension[0,6|0,1|1,6]integer left-parenthesis[6,7] ident[7,10] right-parenthesis[10,11] delim[11,12] comma[12,13] ident[13,14] left-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[14,15]
    prelude[0]: Dimension[0,6] name="pxvar" value=1 integer name[1,6] value[0,1]
    prelude[1]: SimpleBlock[6,11] value="("
      value: Ident[7,10] value="--x"
    prelude[2]: Delim[11,12] value="~"
    prelude[3]: Comma[12,13] value=","
    prelude[4]: Ident[13,14] value="a"
```

## prints {"mode":"beautify"}: code

```
1pxvar/**/(--x) ~,
a {
}

```

## prints {"mode":"copy"}: code

```
1pxvar(--x)~,a{
```
