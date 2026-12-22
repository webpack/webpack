## tokenizes: tokens

```
length 426, sha256 6ea5557fc2f5a6f5
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,30|14,29] ident[30,33] comma[33,34] string[34,38|35,37] ident[38,41] whitespace[41,42] percentage[42,45|42,44]integer
…
age[46,49|46,48]integer right-parenthesis[49,50] right-curly-bracket[50,51] delim[51,52] ident[52,53] left-curly-bracket[53,54] ident[54,59] colon[59,60] ident[60,64] right-curly-bracket[64,65] end=65
```

## parses: tree

```
length 921, sha256 c7c0d53c929785ea
Stylesheet[0,65]
  rules[0]: QualifiedRule[0,51] block[2,51]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,50] name="background" name[3,13] 
…
k[53,65]
    prelude[0]: Delim[51,52] value="."
    prelude[1]: Ident[52,53] value="e"
    declarations: Declaration[54,64] name="color" name[54,59] value[60,64]
      value: Ident[60,64] value="blue"
```

## prints {"mode":"beautify"}: code

```
.b {
  background: linear-gradient(red, "x," red 10% 20%);
}
.e {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
.b{background:linear-gradient(red,"x,"red 10% 20%)}.e{color:blue}
```

## prints {"mode":"copy"}: code

```
.b{background:linear-gradient(red,"x,"red 10% 20%)}.e{color:blue}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
.b{background:linear-gradient(red,"x,"red 10%,"x,"red 20%)}.e{color:blue}
```
