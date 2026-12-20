## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] right-parenthesis[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="p" name[2,3] value[4,15]
      value: Function[4,15] name="var" name[4,7]
        value: Ident[8,14] value="--name"
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(--name);
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name)}
```

## prints {"mode":"copy"}: code

```
a{p:var(--name)}
```
