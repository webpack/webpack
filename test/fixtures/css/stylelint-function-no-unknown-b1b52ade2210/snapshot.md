## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,12] colon[12,13] whitespace[13,14] function[14,22|14,21] right-parenthesis[22,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="position" name[4,12] value[14,23]
      value: Function[14,23] name="running" name[14,21]
```

## prints {"mode":"beautify"}: code

```
a {
  position: running();
}

```

## prints {"mode":"minify"}: code

```
a{position:running()}
```

## prints {"mode":"copy"}: code

```
a { position: running(); }
```
