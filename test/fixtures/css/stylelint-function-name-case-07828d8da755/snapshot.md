## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,19] colon[19,20] whitespace[20,21] function[21,26|21,25] ident[26,34] whitespace[34,35] right-parenthesis[35,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[10,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,36] name="content" name[12,19] value[21,36]
      value: Function[21,36] name="ATTR" name[21,25]
        value[0]: Ident[26,34] value="data-foo"
        value[1]: Whitespace[34,35] value="\n"
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: ATTR(data-foo);
}

```

## prints {"mode":"minify"}: code

```
a:before{content:ATTR(data-foo )}
```

## prints {"mode":"copy"}: code

```
a::before { content: ATTR(data-foo
); }
```
