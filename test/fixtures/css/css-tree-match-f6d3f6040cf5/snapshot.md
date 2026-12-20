## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,13|9,10|10,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] dimension[16,21|16,17|17,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="p" name[2,3] value[4,22]
      value: Function[4,22] name="calc" name[4,8]
        value[0]: Dimension[9,13] name="rad" value=1 integer name[10,13] value[9,10]
        value[1]: Whitespace[13,14] value=" "
        value[2]: Delim[14,15] value="+"
        value[3]: Whitespace[15,16] value=" "
        value[4]: Dimension[16,21] name="turn" value=1 integer name[17,21] value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  p: calc(1rad + 1turn);
}

```

## prints {"mode":"minify"}: code

```
a{p:417.2957795deg}
```

## prints {"mode":"copy"}: code

```
a{p:calc(1rad + 1turn)}
```
