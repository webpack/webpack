## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] ident[7,8] right-parenthesis[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] function[16,20|16,19] ident[20,23] right-parenthesis[23,24] right-curly-bracket[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] function[33,37|33,36] ident[37,40] right-parenthesis[40,41] right-curly-bracket[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,49] colon[49,50] function[50,54|50,53] ident[54,57] right-parenthesis[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: QualifiedRule[0,25] block[9,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,9] name="not" name[2,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,8] value="x"
    declarations: Declaration[10,24] name="color" name[10,15] value[16,24]
      value: Function[16,24] name="var" name[16,19]
        value: Ident[20,23] value="--e"
  rules[1]: QualifiedRule[25,42] block[26,42]
    prelude: Ident[25,26] value="b"
    declarations: Declaration[27,41] name="color" name[27,32] value[33,41]
      value: Function[33,41] name="var" name[33,36]
        value: Ident[37,40] value="--e"
  rules[2]: QualifiedRule[42,59] block[43,59]
    prelude: Ident[42,43] value="c"
    declarations: Declaration[44,58] name="color" name[44,49] value[50,58]
      value: Function[50,58] name="var" name[50,53]
        value: Ident[54,57] value="--e"
```

## prints {"mode":"beautify"}: code

```
a:not(.x) {
  color: var(--e);
}
b {
  color: var(--e);
}
c {
  color: var(--e);
}

```

## prints {"mode":"minify"}: code

```
a:not(.x){color:var(--e)}b,c{color:var(--e)}
```

## prints {"mode":"copy"}: code

```
a:not(.x){color:var(--e)}b{color:var(--e)}c{color:var(--e)}
```
