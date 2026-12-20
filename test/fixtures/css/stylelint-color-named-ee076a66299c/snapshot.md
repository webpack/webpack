## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,17]integer right-parenthesis[17,18] whitespace[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[2,20]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="color" name[4,9] value[11,18]
      value: Function[11,18] name="gray" name[11,15]
        value: Number[16,17] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  color: gray(0);
}

```

## prints {"mode":"minify"}: code

```
a{color:gray(0)}
```

## prints {"mode":"copy"}: code

```
a { color: gray(0) }
```
