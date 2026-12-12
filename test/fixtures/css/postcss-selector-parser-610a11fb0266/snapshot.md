## tokenizes: tokens

```
length 760154, sha256 09b87c0a2b88a6cf
number[0,20000]integer delim[20000,20001] ident[20001,20002] delim[20002,20003] ident[20003,20004] delim[20004,20005] ident[20005,20006] delim[20006,20007] ident[20007,20008] delim[20008,20009] ident[
…
9996,59997] ident[59997,59998] delim[59998,59999] ident[59999,60000] left-curly-bracket[60000,60001] ident[60001,60006] colon[60006,60007] ident[60007,60010] right-curly-bracket[60010,60011] end=60011
```

## parses: tree

```
length 1949167, sha256 4235c2ce220d24d0
Stylesheet[0,60011]
  rules: QualifiedRule[0,60011] block[60000,60011]
    prelude[0]: Number[0,20000] value=null integer value[0,20000]
    prelude[1]: Delim[20000,20001] value="."
    prelude[2]: Id
…
999] value="."
    prelude[40000]: Ident[59999,60000] value="a"
    declarations: Declaration[60001,60010] name="color" name[60001,60006] value[60007,60010]
      value: Ident[60007,60010] value="red"
```

## prints {"mode":"beautify"}: code

```
length 60018, sha256 fb9a922c194fb8b8
11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
…
.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
length 60011, sha256 2398d819813b4ab2
11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
…
a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a{color:red}
```

## prints {"mode":"copy"}: code

```
length 60011, sha256 2398d819813b4ab2
11111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111
…
a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a.a{color:red}
```
