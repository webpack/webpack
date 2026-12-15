## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,10] whitespace[10,11] ident[11,13] whitespace[13,14] number[14,15]integer whitespace[15,16] number[16,17]integer whitespace[17,18] ident[18,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,22] name="inset" name[2,7] value[8,22]
      value[0]: Ident[8,10] value="au"
      value[1]: Whitespace[10,11] value="\n"
      value[2]: Ident[11,13] value="to"
      value[3]: Whitespace[13,14] value=" "
      value[4]: Number[14,15] value=0 integer value[14,15]
      value[5]: Whitespace[15,16] value=" "
      value[6]: Number[16,17] value=0 integer value[16,17]
      value[7]: Whitespace[17,18] value=" "
      value[8]: Ident[18,22] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  inset: au to 0 0 auto;
}

```

## prints {"mode":"minify"}: code

```
a{inset:au to 0 0 auto}
```

## prints {"environment":{"browsers":["ie 9"]},"mode":"minify"}: code

```
a{inset:au to 0 0 auto}
```

## prints {"mode":"copy"}: code

```
a{inset:au
to 0 0 auto}
```
