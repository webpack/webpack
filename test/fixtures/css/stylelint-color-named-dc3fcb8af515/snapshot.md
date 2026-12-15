## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] number[16,17]integer comma[17,18] whitespace[18,19] number[19,20]integer right-parenthesis[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="color" name[4,9] value[11,21]
      value: Function[11,21] name="gray" name[11,15]
        value[0]: Number[16,17] value=0 integer value[16,17]
        value[1]: Comma[17,18] value=","
        value[2]: Whitespace[18,19] value=" "
        value[3]: Number[19,20] value=1 integer value[19,20]
```

## prints {"mode":"beautify"}: code

```
a {
  color: gray(0, 1);
}

```

## prints {"mode":"minify"}: code

```
a{color:gray(0,1)}
```

## prints {"mode":"copy"}: code

```
a { color: gray(0, 1) }
```
