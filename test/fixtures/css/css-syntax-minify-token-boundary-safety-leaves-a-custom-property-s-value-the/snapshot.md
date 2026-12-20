## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,10|6,9] percentage[10,13|10,12]integer end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[1,13]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="--x" name[2,5] value[6,13]
      value: Function[6,13] name="lab" name[6,9]
        value: Percentage[10,13] value=50 integer value[10,12]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: lab(50%);
}

```

## prints {"mode":"minify"}: code

```
a{--x:lab(50%
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:lab(50%)}
```

## prints {"mode":"copy"}: code

```
a{--x:lab(50%
```
