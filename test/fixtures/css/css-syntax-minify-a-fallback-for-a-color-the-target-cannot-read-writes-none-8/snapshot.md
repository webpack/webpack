## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,12|6,11] number[12,15]number whitespace[15,16] number[16,19]number whitespace[19,20] number[20,22]integer right-parenthesis[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="--x" name[2,5] value[6,23]
      value: Function[6,23] name="oklch" name[6,11]
        value[0]: Number[12,15] value=0.7 value[12,15]
        value[1]: Whitespace[15,16] value=" "
        value[2]: Number[16,19] value=0.1 value[16,19]
        value[3]: Whitespace[19,20] value=" "
        value[4]: Number[20,22] value=20 integer value[20,22]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: oklch(0.7 0.1 20);
}

```

## prints {"mode":"minify"}: code

```
a{--x:oklch(0.7 0.1 20)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{--x:oklch(0.7 0.1 20)}
```

## prints {"mode":"copy"}: code

```
a{--x:oklch(0.7 0.1 20)}
```
