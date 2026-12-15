## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] function[13,18|13,17] dimension[18,22|18,19|19,22]integer whitespace[22,23] delim[23,24] whitespace[24,27] dimension[27,30|27,28|28,30]integer right-parenthesis[30,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="padding" name[4,11] value[13,31]
      value: Function[13,31] name="calc" name[13,17]
        value[0]: Dimension[18,22] name="rem" value=1 integer name[19,22] value[18,19]
        value[1]: Whitespace[22,23] value=" "
        value[2]: Delim[23,24] value="+"
        value[3]: Whitespace[24,27] value="\t \t"
        value[4]: Dimension[27,30] name="em" value=1 integer name[28,30] value[27,28]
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
a { padding: calc(1rem +	 	1em); }
```
