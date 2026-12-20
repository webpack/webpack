## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] at-keyword[13,23|14,23] whitespace[23,24] ident[24,25] left-curly-bracket[25,26] ident[26,30] left-curly-bracket[30,31] ident[31,38] colon[38,39] number[39,40]integer right-curly-bracket[40,41] right-curly-bracket[41,42] delim[42,43] ident[43,44] left-curly-bracket[44,45] ident[45,50] colon[50,51] ident[51,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: AtRule[13,42] name="keyframes" name[14,23] block[25,42]
    prelude[0]: Whitespace[23,24] value=" "
    prelude[1]: Ident[24,25] value="k"
    rules: QualifiedRule[26,41] block[30,41]
      prelude: Ident[26,30] value="from"
      declarations: Declaration[31,40] name="opacity" name[31,38] value[39,40]
        value: Number[39,40] value=0 integer value[39,40]
  rules[2]: QualifiedRule[42,55] block[44,55]
    prelude[0]: Delim[42,43] value="."
    prelude[1]: Ident[43,44] value="c"
    declarations: Declaration[45,54] name="color" name[45,50] value[51,54]
      value: Ident[51,54] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
@keyframes k {
  from {
    opacity: 0;
  }
}
.c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}@keyframes k{0%{opacity:0}}.c{color:red}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{color:red}@keyframes k{0%{opacity:0}}.c{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}@keyframes k{from{opacity:0}}.c{color:red}
```
