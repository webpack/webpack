## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] colon[5,6] whitespace[6,7] number[7,8]integer whitespace[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[2,10]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,9] name="x" name[4,5] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
```

## prints {"mode":"beautify"}: code

```
a {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
a{x:1}
```

## parses {"entry":"parseARule"}: tree

```
QualifiedRule[0,10] block[2,10]
  prelude[0]: Ident[0,1] value="a"
  prelude[1]: Whitespace[1,2] value=" "
  declarations: Declaration[4,9] name="x" name[4,5] value[7,8]
    value: Number[7,8] value=1 integer value[7,8]
```

## prints {"mode":"copy"}: code

```
a { x: 1 }
```
