## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] function[9,16|9,15] ident[16,19] right-parenthesis[19,20] whitespace[20,21] number[21,22]integer whitespace[22,23] number[23,24]integer whitespace[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="margin" name[2,8] value[9,26]
      value[0]: Function[9,20] name="var" name[9,15]
        value: Ident[16,19] value="--x"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Number[21,22] value=0 integer value[21,22]
      value[3]: Whitespace[22,23] value=" "
      value[4]: Number[23,24] value=0 integer value[23,24]
      value[5]: Whitespace[24,25] value=" "
      value[6]: Number[25,26] value=0 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: v\61 r(--x) 0 0 0;
}

```

## prints {"mode":"minify"}: code

```
a{margin:var(--x)0 0 0}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{margin:var(--x)0 0 0}
```

## prints {"mode":"copy"}: code

```
a{margin:v\61 r(--x) 0 0 0}
```
