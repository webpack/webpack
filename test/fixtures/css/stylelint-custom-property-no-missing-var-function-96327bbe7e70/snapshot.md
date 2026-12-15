## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,20] comma[20,21] whitespace[21,22] function[22,26|22,25] ident[26,31] right-parenthesis[31,32] right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,33]
      value: Function[11,33] name="var" name[11,14]
        value[0]: Ident[15,20] value="--foo"
        value[1]: Comma[20,21] value=","
        value[2]: Whitespace[21,22] value=" "
        value[3]: Function[22,32] name="var" name[22,25]
          value: Ident[26,31] value="--bar"
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--foo, var(--bar));
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--foo,var(--bar))}
```

## prints {"mode":"copy"}: code

```
a { color: var(--foo, var(--bar)); }
```
