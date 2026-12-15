## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,16|12,15] ident[16,19] comma[19,20] ident[20,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="min-width" name[2,11] value[12,28]
      value: Function[12,28] name="var" name[12,15]
        value[0]: Ident[16,19] value="--x"
        value[1]: Comma[19,20] value=","
        value[2]: Ident[20,27] value="initial"
```

## prints {"mode":"beautify"}: code

```
a {
  min-width: var(--x, initial);
}

```

## prints {"mode":"minify"}: code

```
a{min-width:var(--x,initial)}
```

## prints {"mode":"copy"}: code

```
a{min-width:var(--x,initial)}
```
