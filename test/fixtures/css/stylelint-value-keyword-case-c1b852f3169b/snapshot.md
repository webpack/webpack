## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] ident[18,30] right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="content" name[4,11] value[13,31]
      value: Function[13,31] name="attr" name[13,17]
        value: Ident[18,30] value="value-string"
```

## prints {"mode":"beautify"}: code

```
a {
  content: attr(value-string);
}

```

## prints {"mode":"minify"}: code

```
a{content:attr(value-string)}
```

## prints {"mode":"copy"}: code

```
a { content: attr(value-string); }
```
