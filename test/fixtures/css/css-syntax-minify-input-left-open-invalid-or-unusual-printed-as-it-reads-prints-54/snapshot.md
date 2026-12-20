## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] ident[4,5] right-curly-bracket[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,14] colon[14,15] dimension[15,22|15,16|16,22]integer dimension[22,28|22,25|25,28]number whitespace[28,29] dimension[29,33|29,30|30,33]integer right-curly-bracket[33,34] ident[34,35] left-curly-bracket[35,36] ident[36,37] whitespace[37,38] colon[38,39] ident[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules[0]: QualifiedRule[0,6] block[1,6]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,5] name="b" name[2,3] value[4,5]
      value: Ident[4,5] value="c"
  rules[1]: QualifiedRule[6,34] block[7,34]
    prelude: Ident[6,7] value="a"
    declarations: Declaration[8,33] name="margin" name[8,14] value[15,33]
      value[0]: Dimension[15,22] name="em -0" value=0 integer name[16,22] value[15,16]
      value[1]: Dimension[22,28] name="rem" value=0.25 name[25,28] value[22,25]
      value[2]: Whitespace[28,29] value=" "
      value[3]: Dimension[29,33] name="rem" value=0 integer name[30,33] value[29,30]
  rules[2]: QualifiedRule[34,41] block[35,41]
    prelude: Ident[34,35] value="a"
    declarations: Declaration[36,40] name="b" name[36,37] value[39,40]
      value: Ident[39,40] value="c"
```

## prints {"mode":"beautify"}: code

```
a {
  b: c;
}
a {
  margin: 0em\ -0 0.25rem 0rem;
}
a {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0em\ -0 .25rem 0;b:c}
```

## prints {"environment":{"browsers":["chrome 140","firefox 140","safari 26.2"]},"rewriteCustomProperties":true,"mode":"minify"}: code

```
a{margin:0em\ -0 .25rem 0;b:c}
```

## prints {"mode":"copy"}: code

```
a{b:c}a{margin:0em\ -0.25rem 0rem}a{b
:c}
```
