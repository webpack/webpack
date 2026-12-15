## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,13|9,12] number[13,14]integer right-parenthesis[14,15] delim[15,16] dimension[16,19|16,17|17,19]integer right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="x" name[2,3] value[4,20]
      value: Function[4,20] name="calc" name[4,8]
        value[0]: Function[9,15] name="log" name[9,12]
          value: Number[13,14] value=0 integer value[13,14]
        value[1]: Delim[15,16] value="*"
        value[2]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(log(0) * 1px);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(log(0)*1px)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(log(0)*1px)}
```
