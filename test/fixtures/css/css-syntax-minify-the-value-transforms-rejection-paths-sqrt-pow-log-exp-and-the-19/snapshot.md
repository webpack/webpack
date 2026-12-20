## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] function[9,14|9,13] number[14,15]integer right-parenthesis[15,16] delim[16,17] dimension[17,22|17,20|20,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="x" name[2,3] value[4,23]
      value: Function[4,23] name="calc" name[4,8]
        value[0]: Function[9,16] name="sqrt" name[9,13]
          value: Number[14,15] value=2 integer value[14,15]
        value[1]: Delim[16,17] value="*"
        value[2]: Dimension[17,22] name="px" value=100 integer name[20,22] value[17,20]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(sqrt(2) * 100px);
}

```

## prints {"mode":"minify"}: code

```
a{x:141.42135624px}
```

## prints {"mode":"copy"}: code

```
a{x:calc(sqrt(2)*100px)}
```
