## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] delim[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,20] right-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="s"
    rules: QualifiedRule[3,21] block[9,21]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Delim[4,5] value="."
      prelude[2]: Ident[5,8] value="t\\"
      prelude[3]: Whitespace[8,9] value=" "
      declarations: Declaration[10,20] name="color" name[10,15] value[16,20]
        value: Ident[16,20] value="gray"
```

## prints {"mode":"beautify"}: code

```
.s {
  &.t\\ {
    color: gray;
  }
}

```

## prints {"mode":"minify"}: code

```
.s{&.t\\{color:gray}}
```

## prints {"mode":"copy"}: code

```
.s{&.t\\ {color:gray}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.s.t\\{color:gray}
```
