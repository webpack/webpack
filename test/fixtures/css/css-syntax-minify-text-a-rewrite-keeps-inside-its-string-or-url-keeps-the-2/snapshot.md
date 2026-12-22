## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] delim[4,5] ident[5,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,19] right-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="s"
    rules: QualifiedRule[3,20] block[8,20]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Delim[4,5] value="."
      prelude[2]: Ident[5,8] value="t "
      declarations: Declaration[9,19] name="color" name[9,14] value[15,19]
        value: Ident[15,19] value="gray"
```

## prints {"mode":"beautify"}: code

```
.s {
  &.t\  {
    color: gray;
  }
}

```

## prints {"mode":"minify"}: code

```
.s{&.t\ {color:gray}}
```

## prints {"mode":"copy"}: code

```
.s{&.t\ {color:gray}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.s.t\ {color:gray}
```
