## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] dimension[16,21|16,19|19,21]integer whitespace[21,22] delim[22,23] whitespace[23,24] function[24,28|24,27] ident[28,33] right-parenthesis[33,34] right-parenthesis[34,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="color" name[4,9] value[11,35]
      value: Function[11,35] name="calc" name[11,15]
        value[0]: Dimension[16,21] name="px" value=100 integer name[19,21] value[16,19]
        value[1]: Whitespace[21,22] value=" "
        value[2]: Delim[22,23] value="+"
        value[3]: Whitespace[23,24] value=" "
        value[4]: Function[24,34] name="var" name[24,27]
          value: Ident[28,33] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  color: calc(100px + var(--foo));
}

```

## prints {"mode":"minify"}: code

```
a{color:calc(100px + var(--foo))}
```

## prints {"mode":"copy"}: code

```
a { color: calc(100px + var(--foo)); }
```
