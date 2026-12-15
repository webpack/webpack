## tokenizes: tokens

```
ident[0,1] whitespace[1,2] right-parenthesis[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[6,8]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: RightParenthesis[2,3] value=")"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
a ) b {
}

```

## prints {"mode":"copy"}: code

```
a ) b {}
```
