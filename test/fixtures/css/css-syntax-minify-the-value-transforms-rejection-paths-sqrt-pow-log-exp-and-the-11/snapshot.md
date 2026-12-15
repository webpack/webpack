## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] number[13,14]integer right-parenthesis[14,15] delim[15,16] dimension[16,21|16,19|19,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="x" name[2,3] value[4,22]
      value: Function[4,22] name="calc" name[4,8]
        value[0]: Function[9,15] name="exp" name[9,12]
          value: Number[13,14] value=1 integer value[13,14]
        value[1]: Delim[15,16] value="*"
        value[2]: Dimension[16,21] name="px" value=100 integer name[19,21] value[16,19]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(exp(1) * 100px);
}

```

## prints {"mode":"minify"}: code

```
a{x:271.8281828px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(exp(1)*100px)}
```
