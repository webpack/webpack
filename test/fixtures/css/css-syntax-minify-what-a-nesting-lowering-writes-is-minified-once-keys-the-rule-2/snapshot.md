## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] number[7,8]integer semicolon[8,9] ident[9,14] colon[14,15] ident[15,19] right-curly-bracket[19,20] delim[20,21] ident[21,22] whitespace[22,23] delim[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,20] block[2,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="t"
    declarations[0]: Declaration[3,8] name="--c" name[3,6] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
    declarations[1]: Declaration[9,19] name="color" name[9,14] value[15,19]
      value: Ident[15,19] value="navy"
  rules[1]: QualifiedRule[20,37] block[25,37]
    prelude[0]: Delim[20,21] value="."
    prelude[1]: Ident[21,22] value="t"
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Delim[23,24] value="."
    prelude[4]: Ident[24,25] value="u"
    declarations: Declaration[26,36] name="color" name[26,31] value[32,36]
      value: Ident[32,36] value="navy"
```

## prints {"mode":"beautify"}: code

```
.t {
  --c: 1;
  color: navy;
}
.t .u {
  color: navy;
}

```

## prints {"mode":"minify"}: code

```
.t{--c:1;color:navy}.t .u{color:navy}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
.t{--c:1;color:navy}.t .u{color:navy}
```

## prints {"mode":"copy"}: code

```
.t{--c:1;color:navy}.t .u{color:navy}
```
