## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] comma[14,15] whitespace[15,16] ident[16,19] semicolon[19,20] whitespace[20,21] ident[21,24] right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="p" name[2,3] value[4,25]
      value: Function[4,25] name="var" name[4,7]
        value[0]: Ident[8,14] value="--name"
        value[1]: Comma[14,15] value=","
        value[2]: Whitespace[15,16] value=" "
        value[3]: Ident[16,19] value="foo"
        value[4]: Semicolon[19,20] value=";"
        value[5]: Whitespace[20,21] value=" "
        value[6]: Ident[21,24] value="bar"
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(--name, foo; bar);
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name,foo;bar)}
```

## prints {"mode":"copy"}: code

```
a{p:var(--name, foo; bar)}
```
