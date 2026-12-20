## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] delim[13,14] delim[14,15] dimension[15,20|15,18|18,20]integer right-parenthesis[20,21] left-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] hash[31,35|32,35]# semicolon[35,36] ident[36,41] colon[41,42] function[42,46|42,45] ident[46,49] right-parenthesis[49,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="media" name[1,6] block[21,52]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Delim[13,14] value=">"
      value[2]: Delim[14,15] value="="
      value[3]: Dimension[15,20] name="px" value=600 integer name[18,20] value[15,18]
    rules: QualifiedRule[22,51] block[24,51]
      prelude[0]: Delim[22,23] value="."
      prelude[1]: Ident[23,24] value="a"
      declarations[0]: Declaration[25,35] name="color" name[25,30] value[31,35]
        value: Hash[31,35] value="fff" id name[32,35]
      declarations[1]: Declaration[36,50] name="color" name[36,41] value[42,50]
        value: Function[42,50] name="var" name[42,45]
          value: Ident[46,49] value="--c"
```

## prints {"mode":"beautify"}: code

```
@media (width>=600px) {
  .a {
    color: #fff;
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
@media (width>=600px){.a{color:#fff;color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
@media (width>=600px){.a{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
@media (width>=600px){.a{color:#fff;color:var(--c)}}
```
