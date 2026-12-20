## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,17|13,16] ident[17,28] right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="display" name[4,11] value[13,29]
      value: Function[13,29] name="bar" name[13,16]
        value: Ident[17,28] value="--camelCase"
```

## prints {"mode":"beautify"}: code

```
a {
  display: bar(--camelCase);
}

```

## prints {"mode":"minify"}: code

```
a{display:bar(--camelCase)}
```

## prints {"mode":"copy"}: code

```
a { display: bar(--camelCase); }
```
