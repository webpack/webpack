## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] hash[8,15|9,15]# semicolon[15,16] ident[16,21] colon[21,22] function[22,32|22,31] ident[32,34] whitespace[34,35] ident[35,40] comma[40,41] function[41,47|41,46] number[47,49]number whitespace[49,50] number[50,52]number whitespace[52,53] number[53,55]integer right-parenthesis[55,56] comma[56,57] ident[57,60] right-parenthesis[60,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[1,62]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,15] name="color" name[2,7] value[8,15]
      value: Hash[8,15] value="ed5d5a" id name[9,15]
    declarations[1]: Declaration[16,61] name="color" name[16,21] value[22,61]
      value: Function[22,61] name="color-mix" name[22,31]
        value[0]: Ident[32,34] value="in"
        value[1]: Whitespace[34,35] value=" "
        value[2]: Ident[35,40] value="oklch"
        value[3]: Comma[40,41] value=","
        value[4]: Function[41,56] name="oklch" name[41,46]
          value[0]: Number[47,49] value=0.7 value[47,49]
          value[1]: Whitespace[49,50] value=" "
          value[2]: Number[50,52] value=0.1 value[50,52]
          value[3]: Whitespace[52,53] value=" "
          value[4]: Number[53,55] value=20 integer value[53,55]
        value[5]: Comma[56,57] value=","
        value[6]: Ident[57,60] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: #ed5d5a;
  color: color-mix(in oklch, oklch(0.7 0.1 20), red);
}

```

## prints {"mode":"minify"}: code

```
a{color:#ed5d5a;color:color-mix(in oklch,oklch(.7 .1 20),red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#ed5d5a;color:color-mix(in oklch,oklch(.7 .1 20),red)}
```

## prints {"mode":"copy"}: code

```
a{color:#ed5d5a;color:color-mix(in oklch,oklch(.7 .1 20),red)}
```
