## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] dimension[9,12|9,10|10,12]integer whitespace[12,13] delim[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer right-parenthesis[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,19] name="x" name[2,3] value[4,19]
      value: Function[4,19] name="calc" name[4,8]
        value[0]: Dimension[9,12] name="in" value=1 integer name[10,12] value[9,10]
        value[1]: Whitespace[12,13] value=" "
        value[2]: Delim[13,14] value="+"
        value[3]: Whitespace[14,15] value=" "
        value[4]: Dimension[15,18] name="cm" value=1 integer name[16,18] value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1in + 1cm);
}

```

## prints {"mode":"minify"}: code

```
a{x:3.54cm}
```

## prints {"mode":"minify","convertLengthUnits":true}: code

```
a{x:3.54cm}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1in + 1cm)}
```
