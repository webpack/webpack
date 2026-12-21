## tokenizes: tokens

```
length 406, sha256 046e1a645d69d638
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] function[14,30|14,29] ident[30,33] comma[33,34] ident[34,37] whitespace[37,38] percentage[38,41|38,40]integer whitespace[41,42] p
…
age[42,45|42,44]integer right-parenthesis[45,46] right-curly-bracket[46,47] delim[47,48] ident[48,49] left-curly-bracket[49,50] ident[50,55] colon[55,56] ident[56,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
length 864, sha256 21ebbe77c4db1a41
Stylesheet[0,61]
  rules[0]: QualifiedRule[0,47] block[2,47]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="b"
    declarations: Declaration[3,46] name="background" name[3,13] 
…
k[49,61]
    prelude[0]: Delim[47,48] value="."
    prelude[1]: Ident[48,49] value="e"
    declarations: Declaration[50,60] name="color" name[50,55] value[56,60]
      value: Ident[56,60] value="blue"
```

## prints {"mode":"beautify"}: code

```
.b {
  background: linear-gradient(red, \,x 10% 20%);
}
.e {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
.b{background:linear-gradient(red,\,x 10% 20%)}.e{color:blue}
```

## prints {"mode":"copy"}: code

```
.b{background:linear-gradient(red,\,x 10% 20%)}.e{color:blue}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 60"]}}: code

```
.b{background:linear-gradient(red,\,x 10%,\,x 20%)}.e{color:blue}
```
