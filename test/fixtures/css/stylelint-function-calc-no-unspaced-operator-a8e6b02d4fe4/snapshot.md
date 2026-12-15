## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,22|18,19|19,22]integer whitespace[22,23] delim[23,24] whitespace[24,31] dimension[31,34|31,32|32,34]integer right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
length 582, sha256 d1c821ffe48fac6c
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="padding" name[4,11] v
…
2,23] value=" "
        value[2]: Delim[23,24] value="+"
        value[3]: Whitespace[24,31] value="\t \t\f\n\f\t"
        value[4]: Dimension[31,34] name="em" value=1 integer name[32,34] value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: calc(1rem + 1em);
}

```

## prints {"mode":"minify"}: code

```
a{padding:calc(1rem + 1em)}
```

## prints {"mode":"copy"}: code

```
"a { padding: calc(1rem +\t \t\f\n\f\t1em); }"
```
