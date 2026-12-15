## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] ident[15,21] right-parenthesis[21,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="float" name[4,9] value[11,22]
      value: Function[11,22] name="var" name[11,14]
        value: Ident[15,21] value="--left"
```

## prints {"mode":"beautify"}: code

```
a {
  float: var(--left);
}

```

## prints {"mode":"minify"}: code

```
a{float:var(--left)}
```

## prints {"mode":"copy"}: code

```
a { float: var(--left); }
```
