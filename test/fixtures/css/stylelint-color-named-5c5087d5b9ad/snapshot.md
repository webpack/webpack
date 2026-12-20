## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,16|11,15] percentage[16,18|16,17]integer right-parenthesis[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,20] name="color" name[4,9] value[11,19]
      value: Function[11,19] name="gray" name[11,15]
        value: Percentage[16,18] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  color: gray(0%);
}

```

## prints {"mode":"minify"}: code

```
a{color:gray(0%)}
```

## prints {"mode":"copy"}: code

```
a { color: gray(0%) }
```
