## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,21|13,20] ident[21,33] right-parenthesis[33,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="content" name[4,11] value[13,34]
      value: Function[13,34] name="counter" name[13,20]
        value: Ident[21,33] value="cOuNtEr-NaMe"
```

## prints {"mode":"beautify"}: code

```
a {
  content: counter(cOuNtEr-NaMe);
}

```

## prints {"mode":"minify"}: code

```
a{content:counter(cOuNtEr-NaMe)}
```

## prints {"mode":"copy"}: code

```
a { content: counter(cOuNtEr-NaMe); }
```
