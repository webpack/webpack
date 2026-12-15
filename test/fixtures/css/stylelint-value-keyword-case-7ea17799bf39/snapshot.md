## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,22|13,21] ident[22,34] right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="content" name[4,11] value[13,35]
      value: Function[13,35] name="counters" name[13,21]
        value: Ident[22,34] value="cOuNtEr-NaMe"
```

## prints {"mode":"beautify"}: code

```
a {
  content: counters(cOuNtEr-NaMe);
}

```

## prints {"mode":"minify"}: code

```
a{content:counters(cOuNtEr-NaMe)}
```

## prints {"mode":"copy"}: code

```
a { content: counters(cOuNtEr-NaMe); }
```
