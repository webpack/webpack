## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] comma[14,15] ident[15,20] right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: Function[4,21] name="var" name[4,7]
        value[0]: Ident[8,14] value="--name"
        value[1]: Comma[14,15] value=","
        value[2]: Ident[15,20] value="value"
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(--name, value);
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name,value)}
```

## prints {"mode":"copy"}: code

```
a{p:var(--name,value)}
```
