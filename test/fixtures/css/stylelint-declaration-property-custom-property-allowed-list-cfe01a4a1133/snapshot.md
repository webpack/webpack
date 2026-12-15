## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] function[22,26|22,25] ident[26,35] right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="background-color" name[4,20] value[22,36]
      value: Function[22,36] name="var" name[22,25]
        value: Ident[26,35] value="--foo-baz"
```

## prints {"mode":"beautify"}: code

```
a {
  background-color: var(--foo-baz);
}

```

## prints {"mode":"minify"}: code

```
a{background-color:var(--foo-baz)}
```

## prints {"mode":"copy"}: code

```
a { background-color: var(--foo-baz); }
```
