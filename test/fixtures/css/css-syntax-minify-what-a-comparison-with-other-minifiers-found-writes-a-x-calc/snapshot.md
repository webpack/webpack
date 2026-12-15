## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] function[6,11|6,10] function[11,16|11,15] function[16,20|16,19] ident[20,23] right-parenthesis[23,24] delim[24,25] number[25,26]integer right-parenthesis[26,27] right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="--x" name[2,5] value[6,28]
      value: Function[6,28] name="calc" name[6,10]
        value: Function[11,27] name="calc" name[11,15]
          value[0]: Function[16,24] name="var" name[16,19]
            value: Ident[20,23] value="--a"
          value[1]: Delim[24,25] value="*"
          value[2]: Number[25,26] value=2 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  --x: calc(calc(var(--a)*2));
}

```

## prints {"mode":"minify"}: code

```
a{--x:calc(calc(var(--a)*2))}
```

## prints {"mode":"copy"}: code

```
a{--x:calc(calc(var(--a)*2))}
```
