## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] dimension[9,13|9,11|11,13]integer semicolon[13,14] ident[14,19] colon[19,20] function[20,25|20,24] function[25,29|25,28] ident[29,32] right-parenthesis[32,33] delim[33,34] number[34,35]integer right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,13] name="width" name[3,8] value[9,13]
      value: Dimension[9,13] name="px" value=10 integer name[11,13] value[9,11]
    declarations[1]: Declaration[14,36] name="width" name[14,19] value[20,36]
      value: Function[20,36] name="calc" name[20,24]
        value[0]: Function[25,33] name="var" name[25,28]
          value: Ident[29,32] value="--w"
        value[1]: Delim[33,34] value="*"
        value[2]: Number[34,35] value=2 integer value[34,35]
```

## prints {"mode":"beautify"}: code

```
.a {
  width: 10px;
  width: calc(var(--w) * 2);
}

```

## prints {"mode":"minify"}: code

```
.a{width:10px;width:calc(var(--w)*2)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
.a{width:calc(var(--w)*2)}
```

## prints {"mode":"copy"}: code

```
.a{width:10px;width:calc(var(--w)*2)}
```
