## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,16|12,15] ident[16,19] right-parenthesis[19,20] function[20,27|20,26] dimension[27,31|27,28|28,31]integer right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="transform" name[2,11] value[12,32]
      value[0]: Function[12,20] name="var" name[12,15]
        value: Ident[16,19] value="--a"
      value[1]: Function[20,32] name="rotate" name[20,26]
        value: Dimension[27,31] name="deg" value=0 integer name[28,31] value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: var(--a) rotate(0deg);
}

```

## prints {"mode":"minify"}: code

```
a{transform:var(--a)rotate(0deg)}
```

## prints {"mode":"copy"}: code

```
a{transform:var(--a)rotate(0deg)}
```
