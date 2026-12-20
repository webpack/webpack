## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] right-curly-bracket[6,7] delim[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[9,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: RightCurlyBracket[6,7] value="}"
    prelude[7]: Delim[7,8] value="."
    prelude[8]: Ident[8,9] value="c"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## parses: errors

```
warning[6,7]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.a .b }.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a .b}.c{color:red}
```

## prints {"mode":"copy"}: code

```
.a .b }.c{color:red}
```
