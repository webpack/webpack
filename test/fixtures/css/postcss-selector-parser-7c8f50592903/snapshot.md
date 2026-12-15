## tokenizes: tokens

```
number[0,1]integer whitespace[1,2] number[2,3]integer whitespace[3,4] number[4,5]integer left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[5,16]
    prelude[0]: Number[0,1] value=1 integer value[0,1]
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Number[2,3] value=2 integer value[2,3]
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Number[4,5] value=3 integer value[4,5]
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
1 2 3 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
1 2 3{color:red}
```

## prints {"mode":"copy"}: code

```
1 2 3{color:red}
```
