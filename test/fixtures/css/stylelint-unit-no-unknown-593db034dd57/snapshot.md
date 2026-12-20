## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,21|11,20] dimension[21,23|21,22|22,23]integer right-parenthesis[23,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="width" name[4,9] value[11,24]
      value: Function[11,24] name="YoUr-func" name[11,20]
        value: Dimension[21,23] name="x" value=1 integer name[22,23] value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  width: your-func(1x);
}

```

## prints {"mode":"minify"}: code

```
a{width:your-func(1x)}
```

## prints {"mode":"copy"}: code

```
a { width: YoUr-func(1x); }
```
