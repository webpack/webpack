## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,15] comma[15,16] function[16,22|16,21] number[22,24]number whitespace[24,25] number[25,27]number whitespace[27,28] number[28,30]integer right-parenthesis[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="var" name[8,11]
        value[0]: Ident[12,15] value="--x"
        value[1]: Comma[15,16] value=","
        value[2]: Function[16,31] name="oklch" name[16,21]
          value[0]: Number[22,24] value=0.7 value[22,24]
          value[1]: Whitespace[24,25] value=" "
          value[2]: Number[25,27] value=0.1 value[25,27]
          value[3]: Whitespace[27,28] value=" "
          value[4]: Number[28,30] value=20 integer value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--x, oklch(.7 .1 20));
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--x,oklch(.7 .1 20))}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:var(--x,oklch(.7 .1 20))}
```

## prints {"mode":"copy"}: code

```
a{color:var(--x,oklch(.7 .1 20))}
```
