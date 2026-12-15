## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,11|6,10] number[11,12]integer comma[12,13] number[13,14]integer comma[14,15] number[15,16]integer comma[16,17] number[17,21]number right-parenthesis[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="--x" name[2,5] value[6,22]
      value: Function[6,22] name="rgba" name[6,10]
        value[0]: Number[11,12] value=0 integer value[11,12]
        value[1]: Comma[12,13] value=","
        value[2]: Number[13,14] value=0 integer value[13,14]
        value[3]: Comma[14,15] value=","
        value[4]: Number[15,16] value=0 integer value[15,16]
        value[5]: Comma[16,17] value=","
        value[6]: Number[17,21] value=0.15 value[17,21]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: rgba(0, 0, 0, 0.15);
}

```

## prints {"mode":"minify"}: code

```
a{--x:rgba(0,0,0,0.15)}
```

## prints {"mode":"minify","rewriteCustomProperties":true}: code

```
a{--x:#00000026}
```

## prints {"mode":"copy"}: code

```
a{--x:rgba(0,0,0,0.15)}
```
