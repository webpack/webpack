## tokenizes: tokens

```
length 413, sha256 55942d58a0052942
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,30|14,29] ident[30,33] comma[33,34] string[34,40|35,39] whitespace[40,41] percentage[41,44|41,43]integer whitespace[4
…
age[45,48|45,47]integer right-parenthesis[48,49] right-curly-bracket[49,50] delim[50,51] ident[51,52] left-curly-bracket[52,53] ident[53,58] colon[58,59] ident[59,63] right-curly-bracket[63,64] end=64
```

## parses: tree

```
length 880, sha256 9bec3885b8d6c727
Stylesheet[0,64]
  rules[0]: QualifiedRule[0,50] block[2,50]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,49] name="background" name[3,13] 
…
k[52,64]
    prelude[0]: Delim[50,51] value="."
    prelude[1]: Ident[51,52] value="e"
    declarations: Declaration[53,63] name="color" name[53,58] value[59,63]
      value: Ident[59,63] value="blue"
```

## prints {"mode":"beautify"}: code

```
.b {
  background: linear-gradient(red, 'x"y' 10% 20%);
}
.e {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
.b{background:linear-gradient(red,'x"y' 10% 20%)}.e{color:blue}
```

## prints {"mode":"copy"}: code

```
.b{background:linear-gradient(red,"x\"y" 10% 20%)}.e{color:blue}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
.b{background:linear-gradient(red,'x"y' 10%,'x"y' 20%)}.e{color:blue}
```
