## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,10] colon[10,11] whitespace[11,12] function[12,16|12,15] ident[16,21] right-parenthesis[21,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="margin" name[4,10] value[12,22]
      value: Function[12,22] name="var" name[12,15]
        value: Ident[16,21] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--foo)}
```

## prints {"mode":"copy"}: code

```
a { margin: var(--foo); }
```
