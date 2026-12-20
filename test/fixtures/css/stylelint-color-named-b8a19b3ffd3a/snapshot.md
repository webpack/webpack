## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] percentage[16,19|16,18]integer right-parenthesis[19,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[2,23]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="color" name[4,9] value[11,20]
      value: Function[11,20] name="gray" name[11,15]
        value: Percentage[16,19] value=70 integer value[16,18]
```

## prints {"mode":"beautify"}: code

```
a {
  color: gray(70%);
}

```

## prints {"mode":"minify"}: code

```
a{color:gray(70%)}
```

## prints {"mode":"copy"}: code

```
a { color: gray(70%); }
```
