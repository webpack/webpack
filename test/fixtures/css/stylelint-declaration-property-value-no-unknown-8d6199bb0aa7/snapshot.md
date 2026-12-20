## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] function[9,13|9,12] ident[13,33] right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="top" name[4,7] value[9,34]
      value: Function[9,34] name="env" name[9,12]
        value: Ident[13,33] value="titlebar-area-height"
```

## prints {"mode":"beautify"}: code

```
a {
  top: env(titlebar-area-height);
}

```

## prints {"mode":"minify"}: code

```
a{top:env(titlebar-area-height)}
```

## prints {"mode":"copy"}: code

```
a { top: env(titlebar-area-height); }
```
