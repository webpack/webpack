## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,13] comma[13,14] whitespace[14,15] number[15,16]integer whitespace[16,17] ident[17,20] right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="p" name[2,3] value[4,21]
      value: Function[4,21] name="var" name[4,7]
        value[0]: Ident[8,13] value="--foo"
        value[1]: Comma[13,14] value=","
        value[2]: Whitespace[14,15] value=" "
        value[3]: Number[15,16] value=1 integer value[15,16]
        value[4]: Whitespace[16,17] value=" "
        value[5]: Ident[17,20] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(--foo, 1 foo);
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--foo,1 foo)}
```

## prints {"mode":"copy"}: code

```
a{p:var(--foo, 1 foo)}
```
