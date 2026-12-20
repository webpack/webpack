## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] function[17,21|17,20] ident[21,24] right-parenthesis[24,25] semicolon[25,26] ident[26,31] colon[31,32] function[32,36|32,35] ident[36,39] right-parenthesis[39,40] right-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[2,42]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,41] block[10,41]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations[0]: Declaration[11,25] name="color" name[11,16] value[17,25]
        value: Function[17,25] name="var" name[17,20]
          value: Ident[21,24] value="--a"
      declarations[1]: Declaration[26,40] name="color" name[26,31] value[32,40]
        value: Function[32,40] name="var" name[32,35]
          value: Ident[36,39] value="--b"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    color: var(--a);
    color: var(--b);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{color:var(--a);color:var(--b)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{color:var(--b)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{color:var(--a);color:var(--b)}}
```
