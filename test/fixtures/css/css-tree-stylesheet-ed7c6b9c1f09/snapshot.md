## tokenizes: tokens

```
delim[0,1] ident[1,2] delim[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] right-curly-bracket[6,7] whitespace[7,8] delim[8,9] ident[9,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules[0]: QualifiedRule[0,7] block[4,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Delim[2,3] value="!"
    prelude[3]: Whitespace[3,4] value=" "
  rules[1]: QualifiedRule[8,13] block[11,13]
    prelude[0]: Delim[8,9] value="."
    prelude[1]: Ident[9,10] value="a"
    prelude[2]: Whitespace[10,11] value=" "
```

## prints {"mode":"beautify"}: code

```
.a! {
}
.a {
}

```

## prints {"mode":"copy"}: code

```
.a! { } .a {}
```
