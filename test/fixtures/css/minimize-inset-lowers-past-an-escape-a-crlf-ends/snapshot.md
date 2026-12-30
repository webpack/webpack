## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] function[9,14|9,13] dimension[14,21|14,15|15,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer right-parenthesis[27,28] whitespace[28,29] ident[29,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
length 647, sha256 7dce97962db0cd9a
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,33] name="inset" name[3,8] value[9,3
…
 Whitespace[23,24] value=" "
        value[4]: Dimension[24,27] name="vw" value=1 integer name[25,27] value[24,25]
      value[1]: Whitespace[28,29] value=" "
      value[2]: Ident[29,33] value="auto"
```

## prints {"mode":"beautify"}: code

```
.a {
  inset: calc(1\\65\r
m + 1vw) auto;
}

```

## prints {"mode":"minify"}: code

```
.a{inset:calc(1\\65\r
m + 1vw)auto}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 70"]}}: code

```
.a{top:calc(1\\65\r
m + 1vw);right:auto;bottom:calc(1\\65\r
m + 1vw);left:auto}
```

## prints {"mode":"copy"}: code

```
.a{inset:calc(1\\65\r
m + 1vw) auto}
```
