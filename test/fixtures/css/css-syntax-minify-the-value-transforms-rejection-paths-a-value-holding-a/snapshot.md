## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,15] comma[15,16] ident[16,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="color" name[2,7] value[8,28]
      value: Function[8,28] name="var" name[8,11]
        value[0]: Ident[12,15] value="--x"
        value[1]: Comma[15,16] value=","
        value[2]: Ident[16,27] value="transparent"
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--x, transparent);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--x,transparent)}
```

## prints {"mode":"copy"}: code

```
a{color:var(--x,transparent)}
```
