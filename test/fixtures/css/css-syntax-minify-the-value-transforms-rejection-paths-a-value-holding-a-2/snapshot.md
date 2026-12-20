## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,16|12,15] ident[16,19] right-parenthesis[19,20] function[20,31|20,30] dimension[31,34|31,32|32,34]integer right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="transform" name[2,11] value[12,35]
      value[0]: Function[12,20] name="var" name[12,15]
        value: Ident[16,19] value="--a"
      value[1]: Function[20,35] name="translateX" name[20,30]
        value: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: var(--a) translateX(1px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:var(--a)translateX(1px)}
```

## prints {"mode":"copy"}: code

```
a{transform:var(--a)translateX(1px)}
```
