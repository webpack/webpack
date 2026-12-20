## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,24] right-parenthesis[24,25] semicolon[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,25] name="color" name[4,9] value[11,25]
      value: Function[11,25] name="var" name[11,14]
        value: Ident[15,24] value="--foo-baz"
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--foo-baz);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--foo-baz)}
```

## prints {"mode":"copy"}: code

```
a { color: var(--foo-baz); }
```
