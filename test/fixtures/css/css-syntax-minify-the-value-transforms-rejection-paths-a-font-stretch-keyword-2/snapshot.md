## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] function[15,19|15,18] ident[19,22] comma[22,23] ident[23,32] right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="font-stretch" name[2,14] value[15,33]
      value: Function[15,33] name="var" name[15,18]
        value[0]: Ident[19,22] value="--x"
        value[1]: Comma[22,23] value=","
        value[2]: Ident[23,32] value="condensed"
```

## prints {"mode":"beautify"}: code

```
a {
  font-stretch: var(--x, condensed);
}

```

## prints {"mode":"minify"}: code

```
a{font-stretch:var(--x,condensed)}
```

## prints {"mode":"copy"}: code

```
a{font-stretch:var(--x,condensed)}
```
