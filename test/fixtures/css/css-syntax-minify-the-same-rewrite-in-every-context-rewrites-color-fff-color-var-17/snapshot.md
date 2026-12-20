## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] ident[5,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] function[17,21|17,20] ident[21,24] right-parenthesis[24,25] right-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,26] block[10,26]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Ident[5,10] value="hover"
      declarations: Declaration[11,25] name="color" name[11,16] value[17,25]
        value: Function[17,25] name="var" name[17,20]
          value: Ident[21,24] value="--c"
```

## prints {"mode":"beautify"}: code

```
.p {
  &:hover {
    color: var(--c);
  }
}

```

## prints {"mode":"minify"}: code

```
.p{&:hover{color:var(--c)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{&:hover{color:var(--c)}}
```

## prints {"mode":"copy"}: code

```
.p{&:hover{color:var(--c)}}
```
