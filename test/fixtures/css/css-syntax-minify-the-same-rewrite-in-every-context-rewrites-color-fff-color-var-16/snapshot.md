## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] hash[17,21|18,21]# semicolon[21,22] ident[22,27] colon[27,28] function[28,32|28,31] ident[32,35] right-parenthesis[35,36] right-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,37] block[10,37]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,21] name="color" name[11,16] value[17,21]
        value: Hash[17,21] value="fff" id name[18,21]
      declarations[1]: Declaration[22,36] name="color" name[22,27] value[28,36]
        value: Function[28,36] name="var" name[28,31]
          value: Ident[32,35] value="--c"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    color: #fff;
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{color:#fff;color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{color:#fff;color:var(--c)}}
```
