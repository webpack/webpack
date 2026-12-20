## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] number[11,12]integer semicolon[12,13] whitespace[13,14] ident[14,19] colon[19,20] whitespace[20,21] function[21,25|21,24] function[25,29|25,28] ident[29,34] right-parenthesis[34,35] whitespace[35,36] number[36,37]integer whitespace[37,38] number[38,39]integer right-parenthesis[39,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,12] name="--foo" name[4,9] value[11,12]
      value: Number[11,12] value=0 integer value[11,12]
    declarations[1]: Declaration[14,40] name="color" name[14,19] value[21,40]
      value: Function[21,40] name="rgb" name[21,24]
        value[0]: Function[25,35] name="var" name[25,28]
          value: Ident[29,34] value="--foo"
        value[1]: Whitespace[35,36] value=" "
        value[2]: Number[36,37] value=0 integer value[36,37]
        value[3]: Whitespace[37,38] value=" "
        value[4]: Number[38,39] value=0 integer value[38,39]
```

## prints {"mode":"beautify"}: code

```
a {
  --foo: 0;
  color: rgb(var(--foo) 0 0);
}

```

## prints {"mode":"minify"}: code

```
a{--foo:0;color:rgb(var(--foo) 0 0)}
```

## prints {"mode":"copy"}: code

```
a { --foo: 0; color: rgb(var(--foo) 0 0); }
```
