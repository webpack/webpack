## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] comma[14,15] right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="p" name[2,3] value[4,16]
      value: Function[4,16] name="var" name[4,7]
        value[0]: Ident[8,14] value="--name"
        value[1]: Comma[14,15] value=","
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(--name,);
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name,)}
```

## prints {"mode":"copy"}: code

```
a{p:var(--name,)}
```
