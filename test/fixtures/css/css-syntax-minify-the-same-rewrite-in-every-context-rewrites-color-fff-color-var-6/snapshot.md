## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,15] whitespace[15,16] left-parenthesis[16,17] ident[17,22] delim[22,23] delim[23,24] dimension[24,29|24,27|27,29]integer right-parenthesis[29,30] left-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,39] colon[39,40] hash[40,44|41,44]# semicolon[44,45] ident[45,50] colon[50,51] function[51,55|51,54] ident[55,58] right-parenthesis[58,59] right-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: AtRule[0,61] name="container" name[1,10] block[30,61]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: SimpleBlock[16,30] value="("
      value[0]: Ident[17,22] value="width"
      value[1]: Delim[22,23] value=">"
      value[2]: Delim[23,24] value="="
      value[3]: Dimension[24,29] name="px" value=400 integer name[27,29] value[24,27]
    rules: QualifiedRule[31,60] block[33,60]
      prelude[0]: Delim[31,32] value="."
      prelude[1]: Ident[32,33] value="a"
      declarations[0]: Declaration[34,44] name="color" name[34,39] value[40,44]
        value: Hash[40,44] value="fff" id name[41,44]
      declarations[1]: Declaration[45,59] name="color" name[45,50] value[51,59]
        value: Function[51,59] name="var" name[51,54]
          value: Ident[55,58] value="--c"
```

## prints {"mode":"beautify"}: code

```
@container card (width>=400px) {
  .a {
    color: #fff;
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
@container card (width>=400px){.a{color:#fff;color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@container card (width>=400px){.a{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
@container card (width>=400px){.a{color:#fff;color:var(--c)}}
```
