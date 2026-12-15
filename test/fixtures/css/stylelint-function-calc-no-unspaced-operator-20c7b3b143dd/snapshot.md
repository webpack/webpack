## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] right-parenthesis[18,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="padding" name[4,11] value[13,19]
      value: Function[13,19] name="calc" name[13,17]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc();
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc()}
```

## prints {"mode":"copy"}: code

```
a { padding: calc(); }
```
