## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,13|8,12] dimension[13,16|13,14|14,16]integer delim[16,17] number[17,20]number right-parenthesis[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,21] name="width" name[2,7] value[8,21]
      value: Function[8,21] name="calc" name[8,12]
        value[0]: Dimension[13,16] name="em" value=1 integer name[14,16] value[13,14]
        value[1]: Delim[16,17] value="/"
        value[2]: Number[17,20] value=9.5 value[17,20]
```

## prints {"mode":"beautify"}: code

```
a {
  width: calc(1em / 9.5);
}

```

## prints {"mode":"minify"}: code

```
a{width:.10526316em}
```

## prints {"mode":"copy"}: code

```
a{width:calc(1em/9.5)}
```
