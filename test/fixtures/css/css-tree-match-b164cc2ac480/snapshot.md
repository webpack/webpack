## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] whitespace[5,6] right-parenthesis[6,7] whitespace[7,8] function[8,10|8,9] whitespace[10,11] ident[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="p" name[2,3] value[4,13]
      value[0]: Ident[4,5] value="c"
      value[1]: Whitespace[5,6] value=" "
      value[2]: RightParenthesis[6,7] value=")"
      value[3]: Whitespace[7,8] value=" "
      value[4]: Function[8,13] name="a" name[8,9]
        value[0]: Whitespace[10,11] value=" "
        value[1]: Ident[11,12] value="b"
        value[2]: RightCurlyBracket[12,13] value="}"
```

## prints {"mode":"beautify"}: code

```
a {
  p: c ) a(b});
}

```

## prints {"mode":"minify"}: code

```
a{p:c)a(b})}
```

## prints {"mode":"copy"}: code

```
a{p:c ) a( b}
```
