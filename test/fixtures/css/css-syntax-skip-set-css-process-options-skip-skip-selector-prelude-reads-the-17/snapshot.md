## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] right-parenthesis[6,7] right-square-bracket[7,8] whitespace[8,9] delim[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[11,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: RightParenthesis[6,7] value=")"
    prelude[7]: RightSquareBracket[7,8] value="]"
    prelude[8]: Whitespace[8,9] value=" "
    prelude[9]: Delim[9,10] value="."
    prelude[10]: Ident[10,11] value="c"
    declarations: Declaration[12,21] name="color" name[12,17] value[18,21]
      value: Ident[18,21] value="red"
```

## prints {"mode":"beautify"}: code

```
.a .b )] .c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a .b)] .c{color:red}
```

## prints {"mode":"copy"}: code

```
.a .b )] .c{color:red}
```
