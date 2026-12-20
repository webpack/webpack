## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,27|13,26] right-parenthesis[27,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="z-index" name[4,11] value[13,28]
      value: Function[13,28] name="sibling-index" name[13,26]
```

## prints {"mode":"beautify"}: code

```
a {
  z-index: sibling-index();
}

```

## prints {"mode":"minify"}: code

```
a{z-index:sibling-index()}
```

## prints {"mode":"copy"}: code

```
a { z-index: sibling-index(); }
```
