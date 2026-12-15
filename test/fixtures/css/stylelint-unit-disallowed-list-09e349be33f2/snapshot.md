## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] function[15,25|15,24] dimension[25,30|25,28|28,30]integer comma[30,31] whitespace[31,32] dimension[32,37|32,35|35,37]integer right-parenthesis[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="transform" name[4,13] value[15,38]
      value: Function[15,38] name="translate" name[15,24]
        value[0]: Dimension[25,30] name="px" value=100 integer name[28,30] value[25,28]
        value[1]: Comma[30,31] value=","
        value[2]: Whitespace[31,32] value=" "
        value[3]: Dimension[32,37] name="px" value=100 integer name[35,37] value[32,35]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: translate(100px, 100px);
}

```

## prints {"mode":"minify"}: code

```
a{transform:translate(100px,100px)}
```

## prints {"mode":"copy"}: code

```
a { transform: translate(100px, 100px) }
```
