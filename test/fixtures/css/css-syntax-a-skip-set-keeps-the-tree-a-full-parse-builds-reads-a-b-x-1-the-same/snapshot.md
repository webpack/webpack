## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] whitespace[4,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] whitespace[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="b" name[2,3] value[5,10]
      value: SimpleBlock[5,10] value="{"
        value[0]: Ident[6,7] value="x"
        value[1]: Colon[7,8] value=":"
        value[2]: Number[8,9] value=1 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
a {
  b: {
    x: 1;
  };
}

```

## prints {"mode":"minify"}: code

```
a{b:{x:1}}
```

## prints {"mode":"copy"}: code

```
a{b: {x:1} }
```
