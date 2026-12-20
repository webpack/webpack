## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] warning[7,8]:newline-in-string bad-string[5,7|6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[2,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="x"
    rules: QualifiedRule[3,10] block[8,10]
      prelude[0]: Ident[3,4] value="a"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: BadString[5,7] value="\"q" value[6,7]
      prelude[3]: Whitespace[7,8] value="\n"
```

## parses: errors

```
warning[7,8]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
.x {
  a:"q
 {
  }
}

```

## prints {"mode":"copy"}: code

```
.x{a:"q
{}}
```
