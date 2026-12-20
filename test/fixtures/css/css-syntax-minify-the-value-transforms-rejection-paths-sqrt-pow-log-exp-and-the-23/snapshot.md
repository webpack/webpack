## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer delim[10,11] number[11,17]number right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Function[4,18] name="calc" name[4,8]
        value[0]: Number[9,10] value=1 integer value[9,10]
        value[1]: Delim[10,11] value="/"
        value[2]: Number[11,17] value=1e-320 value[11,17]
```

## prints {"mode":"beautify"}: code

```
a {
  x: calc(1 / 1e-320);
}

```

## prints {"mode":"minify"}: code

```
a{x:calc(1/1e-320)}
```

## prints {"mode":"copy"}: code

```
a{x:calc(1/1e-320)}
```
