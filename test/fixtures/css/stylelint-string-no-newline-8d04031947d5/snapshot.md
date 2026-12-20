## tokenizes: tokens

```
ident[0,1] colon[1,2] colon[2,3] ident[3,9] whitespace[9,10] left-curly-bracket[10,11] whitespace[11,12] ident[12,19] colon[19,20] whitespace[20,21] warning[25,26]:newline-in-string bad-string[21,25|22,25] whitespace[25,26] ident[26,29] error[33,33]:eof-in-string string[29,33|30,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[10,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,9] value="before"
    prelude[4]: Whitespace[9,10] value=" "
    declarations: Declaration[12,33] name="content" name[12,19] value[21,33]
      value[0]: BadString[21,25] value="'one" value[22,25]
      value[1]: Whitespace[25,26] value="\n"
      value[2]: Ident[26,29] value="two"
      value[3]: String[29,33] value="; }" value[30,33]
```

## parses: errors

```
warning[25,26]:newline-in-string error[33,33]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
a::before {
  content: 'one
 two "; }";
}

```

## prints {"mode":"minify"}: code

```
a:before{content:'one
two"; }"}
```

## prints {"mode":"copy"}: code

```
a::before { content: 'one
two'; }
```
