## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,10]integer comma[10,11] number[11,12]integer comma[12,13] number[13,14]integer comma[14,15] number[15,17]number right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="x" name[2,3] value[4,18]
      value: Function[4,18] name="rgba" name[4,8]
        value[0]: Number[9,10] value=0 integer value[9,10]
        value[1]: Comma[10,11] value=","
        value[2]: Number[11,12] value=0 integer value[11,12]
        value[3]: Comma[12,13] value=","
        value[4]: Number[13,14] value=0 integer value[13,14]
        value[5]: Comma[14,15] value=","
        value[6]: Number[15,17] value=0.5 value[15,17]
```

## prints {"mode":"beautify"}: code

```
a {
  x: rgba(0, 0, 0, 0.5);
}

```

## prints {"mode":"minify"}: code

```
a{x:#00000080}
```

## prints {"mode":"copy"}: code

```
a{x:rgba(0,0,0,.5)}
```
