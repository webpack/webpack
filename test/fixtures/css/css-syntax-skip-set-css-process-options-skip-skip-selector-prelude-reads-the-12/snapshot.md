## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] string[6,9|7,8] whitespace[9,10] delim[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[12,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: String[6,9] value="{" value[7,8]
    prelude[7]: Whitespace[9,10] value=" "
    prelude[8]: Delim[10,11] value="."
    prelude[9]: Ident[11,12] value="c"
    declarations: Declaration[13,22] name="color" name[13,18] value[19,22]
      value: Ident[19,22] value="red"
```

## prints {"mode":"beautify"}: code

```
.a .b "{" .c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a .b "{" .c{color:red}
```

## prints {"mode":"copy"}: code

```
.a .b '{' .c{color:red}
```
