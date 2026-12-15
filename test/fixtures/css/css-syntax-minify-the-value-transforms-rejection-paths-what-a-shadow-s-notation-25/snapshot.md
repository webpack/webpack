## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] number[13,14]integer whitespace[14,15] number[15,16]integer whitespace[16,17] function[17,21|17,20] ident[21,24] comma[24,25] ident[25,37] right-parenthesis[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="box-shadow" name[2,12] value[13,38]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Number[15,16] value=0 integer value[15,16]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Function[17,38] name="var" name[17,20]
        value[0]: Ident[21,24] value="--c"
        value[1]: Comma[24,25] value=","
        value[2]: Ident[25,37] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  box-shadow: 0 0 var(--c, currentcolor);
}

```

## prints {"mode":"minify"}: code

```
a{box-shadow:0 0 var(--c,currentcolor)}
```

## prints {"mode":"copy"}: code

```
a{box-shadow:0 0 var(--c,currentcolor)}
```
