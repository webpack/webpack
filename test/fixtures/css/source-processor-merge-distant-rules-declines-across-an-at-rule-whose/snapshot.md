## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] at-keyword[13,23|14,23] whitespace[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] hash[37,41|38,41] right-curly-bracket[41,42] right-curly-bracket[42,43] delim[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,51] colon[51,52] ident[52,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: AtRule[13,43] name="keyframes" name[14,23] block[25,43]
    prelude[0]: Whitespace[23,24] value=" "
    prelude[1]: Ident[24,25] value="k"
    rules: QualifiedRule[26,42] block[30,42]
      prelude: Ident[26,30] value="from"
      declarations: Declaration[31,41] name="color" name[31,36] value[37,41]
        value: Hash[37,41] value="00f" name[38,41]
  rules[2]: QualifiedRule[43,56] block[45,56]
    prelude[0]: Delim[43,44] value="."
    prelude[1]: Ident[44,45] value="c"
    declarations: Declaration[46,55] name="color" name[46,51] value[52,55]
      value: Ident[52,55] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
@keyframes k {
  from {
    color: #00f;
  }
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}@keyframes k{0%{color:#00f}}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{color:red}@keyframes k{0%{color:#00f}}.c{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}@keyframes k{from{color:#00f}}.c{color:red}
```
