## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,23|12,22] function[23,27|23,26] ident[27,30] right-parenthesis[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="transform" name[2,11] value[12,32]
      value: Function[12,32] name="TRANSLATEY" name[12,22]
        value: Function[23,31] name="var" name[23,26]
          value: Ident[27,30] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  transform: TRANSLATEY(var(--x));
}

```

## prints {"mode":"minify"}: code

```
a{transform:TRANSLATEY(var(--x))}
```

## prints {"mode":"copy"}: code

```
a{transform:TRANSLATEY(var(--x))}
```
