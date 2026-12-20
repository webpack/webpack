## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,13|9,10|10,13]integer whitespace[13,14] delim[14,15] whitespace[15,16] dimension[16,20|16,17|17,20]integer right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="x" name[2,3] value[4,21]
      value: Function[4,21] name="calc" name[4,8]
        value[0]: Dimension[9,13] name="rad" value=1 integer name[10,13] value[9,10]
        value[1]: Whitespace[13,14] value=" "
        value[2]: Delim[14,15] value="+"
        value[3]: Whitespace[15,16] value=" "
        value[4]: Dimension[16,20] name="deg" value=1 integer name[17,20] value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1rad + 1deg);
}

```

## prints {"mode":"minify"}: code

```
a{x:58.2957795deg}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1rad + 1deg)}
```
