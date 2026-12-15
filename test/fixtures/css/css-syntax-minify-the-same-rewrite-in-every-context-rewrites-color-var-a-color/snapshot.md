## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] function[9,13|9,12] ident[13,16] right-parenthesis[16,17] semicolon[17,18] ident[18,23] colon[23,24] function[24,28|24,27] ident[28,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,17] name="color" name[3,8] value[9,17]
      value: Function[9,17] name="var" name[9,12]
        value: Ident[13,16] value="--a"
    declarations[1]: Declaration[18,32] name="color" name[18,23] value[24,32]
      value: Function[24,32] name="var" name[24,27]
        value: Ident[28,31] value="--b"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: var(--a);
  color: var(--b);
}

```

## prints {"mode":"minify"}: code

```
.a{color:var(--a);color:var(--b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{color:var(--b)}
```

## prints {"mode":"copy"}: code

```
.a{color:var(--a);color:var(--b)}
```
