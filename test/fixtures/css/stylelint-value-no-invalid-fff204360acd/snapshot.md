## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] ident[18,26] right-parenthesis[26,27] whitespace[27,28] right-parenthesis[28,29] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="content" name[4,11] value[13,29]
      value[0]: Function[13,27] name="attr" name[13,17]
        value: Ident[18,26] value="data-foo"
      value[1]: Whitespace[27,28] value=" "
      value[2]: RightParenthesis[28,29] value=")"
```

## prints {"mode":"beautify"}: code

```
a {
  content: attr(data-foo) );
}

```

## prints {"mode":"minify"}: code

```
a{content:attr(data-foo))}
```

## prints {"mode":"copy"}: code

```
a { content: attr(data-foo) ); }
```
