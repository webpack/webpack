## tokenizes: tokens

```
length 1657, sha256 c0aa573b55f4f617
delim[0,1] ident[1,3] colon[3,4] ident[4,12] comma[12,13] colon[13,14] function[14,21|14,20] delim[21,22] ident[22,23] right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] iden
…
93,194] function[194,202|194,201] delim[202,203] ident[203,204] right-parenthesis[204,205] left-curly-bracket[205,206] ident[206,211] colon[211,212] ident[212,215] right-curly-bracket[215,216] end=216
```

## parses: tree

```
length 3317, sha256 486e737fb5fdd570
Stylesheet[0,216]
  rules[0]: QualifiedRule[0,35] block[24,35]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,3] value="a0"
    prelude[2]: Colon[3,4] value=":"
    prelude[3]: Ident[4,1
…
    value[0]: Delim[202,203] value="."
      value[1]: Ident[203,204] value="b"
    declarations: Declaration[206,215] name="color" name[206,211] value[212,215]
      value: Ident[212,215] value="red"
```

## prints {"mode":"beautify"}: code

```
.a0:autofill,
:n\\6f t(.b) {
  color: red;
}
.a1:autofill,
:n\\6f	t(.b) {
  color: red;
}
.a2:autofill,
:n\\6f
t(.b) {
  color: red;
}
.a3:autofill,
:n\\6f\ft(.b) {
  color: red;
}
.a4:autofill,
:n\\6f\rt(.b) {
  color: red;
}
.a5:autofill,
:n\\6f\r
t(.b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a0:autofill,:not(.b){color:red}.a1:autofill,:not(.b){color:red}.a2:autofill,:not(.b){color:red}.a3:autofill,:not(.b){color:red}.a4:autofill,:not(.b){color:red}.a5:autofill,:not(.b){color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]},"transforms":{"rewriteEscapes":false}}: code

```
length 406, sha256 2e83c9186e67d34e
.a0:-webkit-autofill{color:red}.a0:autofill,:n\\6f t(.b){color:red}.a1:-webkit-autofill{color:red}.a1:autofill,:n\\6f	t(.b){color:red}.a2:-webkit-autofill{color:red}.a2:autofill,:n\\6f
t(.b){color:red
…
webkit-autofill{color:red}.a3:autofill,:n\\6f\ft(.b){color:red}.a4:-webkit-autofill{color:red}.a4:autofill,:n\\6f\rt(.b){color:red}.a5:-webkit-autofill{color:red}.a5:autofill,:n\\6f\r
t(.b){color:red}
```

## prints {"mode":"copy"}: code

```
.a0:autofill,:n\\6f t(.b){color:red}
.a1:autofill,:n\\6f	t(.b){color:red}
.a2:autofill,:n\\6f
t(.b){color:red}
.a3:autofill,:n\\6f\ft(.b){color:red}
.a4:autofill,:n\\6f\rt(.b){color:red}
.a5:autofill,:n\\6f\r
t(.b){color:red}
```
