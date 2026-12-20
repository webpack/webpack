## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] hash[12,16|13,16]# semicolon[16,17] ident[17,22] colon[22,23] function[23,27|23,26] ident[27,30] right-parenthesis[30,31] right-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,32] block[5,32]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations[0]: Declaration[6,16] name="color" name[6,11] value[12,16]
        value: Hash[12,16] value="fff" id name[13,16]
      declarations[1]: Declaration[17,31] name="color" name[17,22] value[23,31]
        value: Function[23,31] name="var" name[23,26]
          value: Ident[27,30] value="--c"
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    color: #fff;
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{color:#fff;color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{color:#fff;color:var(--c)}}
```
