## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,9|4,8] number[9,12]integer comma[12,13] number[13,14]integer comma[14,15] number[15,16]integer comma[16,17] number[17,19]number right-parenthesis[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,20] name="x" name[2,3] value[4,20]
      value: Function[4,20] name="rgba" name[4,8]
        value[0]: Number[9,12] value=255 integer value[9,12]
        value[1]: Comma[12,13] value=","
        value[2]: Number[13,14] value=0 integer value[13,14]
        value[3]: Comma[14,15] value=","
        value[4]: Number[15,16] value=0 integer value[15,16]
        value[5]: Comma[16,17] value=","
        value[6]: Number[17,19] value=0.8 value[17,19]
```

## prints {"mode":"beautify"}: code

```
a {
  x: rgba(255, 0, 0, 0.8);
}

```

## prints {"mode":"minify"}: code

```
a{x:#f00c}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{x:rgba(255,0,0,.8)}
```

## prints {"mode":"copy"}: code

```
a{x:rgba(255,0,0,.8)}
```
