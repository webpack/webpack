## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,15] colon[15,16] function[16,27|16,26] function[27,32|27,31] dimension[32,36|32,33|33,36]integer whitespace[36,37] delim[37,38] whitespace[38,39] percentage[39,41|39,40]integer right-parenthesis[41,42] right-parenthesis[42,43] right-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[2,45]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules: QualifiedRule[3,44] block[5,44]
      prelude[0]: Delim[3,4] value="."
      prelude[1]: Ident[4,5] value="a"
      declarations: Declaration[6,43] name="transform" name[6,15] value[16,43]
        value: Function[16,43] name="translateX" name[16,26]
          value: Function[27,42] name="calc" name[27,31]
            value[0]: Dimension[32,36] name="rem" value=1 integer name[33,36] value[32,33]
            value[1]: Whitespace[36,37] value=" "
            value[2]: Delim[37,38] value="-"
            value[3]: Whitespace[38,39] value=" "
            value[4]: Percentage[39,41] value=0 integer value[39,40]
```

## prints {"mode":"beautify"}: code

```
.p {
  .a {
    transform: translateX(calc(1rem - 0%));
  }
}

```

## prints {"mode":"minify"}: code

```
.p{.a{transform:translate(1rem)}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.p{.a{transform:translate(1rem)}}
```

## prints {"mode":"copy"}: code

```
.p{.a{transform:translateX(calc(1rem - 0%))}}
```
