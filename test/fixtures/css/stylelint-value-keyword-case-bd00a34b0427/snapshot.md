## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,15|13,14] ident[15,19] right-parenthesis[19,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="display" name[4,11] value[13,20]
      value: Function[13,20] name="t" name[13,14]
        value: Ident[15,19] value="flex"
```

## prints {"mode":"beautify"}: code

```
a {
  display: t(flex);
}

```

## prints {"mode":"minify"}: code

```
a{display:t(flex)}
```

## prints {"mode":"copy"}: code

```
a { display: t(flex); }
```
