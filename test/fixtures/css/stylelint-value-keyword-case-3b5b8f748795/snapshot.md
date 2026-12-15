## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,19|15,18] ident[19,34] right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="font-size" name[4,13] value[15,35]
      value: Function[15,35] name="var" name[15,18]
        value: Ident[19,34] value="--some-fs-BLOCK"
```

## prints {"mode":"beautify"}: code

```
a {
  font-size: var(--some-fs-BLOCK);
}

```

## prints {"mode":"minify"}: code

```
a{font-size:var(--some-fs-BLOCK)}
```

## prints {"mode":"copy"}: code

```
a { font-size: var(--some-fs-BLOCK); }
```
