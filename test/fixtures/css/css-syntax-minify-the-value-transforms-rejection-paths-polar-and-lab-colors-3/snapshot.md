## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer comma[10,11] percentage[11,15|11,14]integer comma[15,16] percentage[16,19|16,18]integer comma[19,20] number[20,21]integer right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="x" name[2,3] value[4,22]
      value: Function[4,22] name="hsla" name[4,8]
        value[0]: Number[9,10] value=0 integer value[9,10]
        value[1]: Comma[10,11] value=","
        value[2]: Percentage[11,15] value=100 integer value[11,14]
        value[3]: Comma[15,16] value=","
        value[4]: Percentage[16,19] value=50 integer value[16,18]
        value[5]: Comma[19,20] value=","
        value[6]: Number[20,21] value=1 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hsla(0, 100%, 50%, 1);
}

```

## prints {"mode":"minify"}: code

```
a{x:red}
```

## prints {"mode":"copy"}: code

```
a{x:hsla(0,100%,50%,1)}
```
