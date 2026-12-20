## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,15|8,14] number[15,18]integer comma[18,19] number[19,20]integer comma[20,21] number[21,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="color" name[2,7] value[8,23]
      value: Function[8,23] name="rgb" name[8,14]
        value[0]: Number[15,18] value=255 integer value[15,18]
        value[1]: Comma[18,19] value=","
        value[2]: Number[19,20] value=0 integer value[19,20]
        value[3]: Comma[20,21] value=","
        value[4]: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  color: \72 gb(255, 0, 0);
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:\72 gb(255,0,0)}
```
