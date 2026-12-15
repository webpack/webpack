## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,31] comma[31,32] function[32,38|32,37] ident[38,48] whitespace[48,49] number[49,50]integer whitespace[50,51] number[51,52]integer whitespace[52,53] number[53,54]integer right-parenthesis[54,55] comma[55,56] function[56,62|56,61] ident[62,72] whitespace[72,73] number[73,74]integer whitespace[74,75] number[75,76]integer whitespace[76,77] number[77,78]integer right-parenthesis[78,79] right-parenthesis[79,80] right-curly-bracket[80,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: QualifiedRule[0,81] block[1,81]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,80] name="color" name[2,7] value[8,80]
      value: Function[8,80] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,31] value="display-p3"
        value[3]: Comma[31,32] value=","
        value[4]: Function[32,55] name="color" name[32,37]
          value[0]: Ident[38,48] value="display-p3"
          value[1]: Whitespace[48,49] value=" "
          value[2]: Number[49,50] value=1 integer value[49,50]
          value[3]: Whitespace[50,51] value=" "
          value[4]: Number[51,52] value=0 integer value[51,52]
          value[5]: Whitespace[52,53] value=" "
          value[6]: Number[53,54] value=0 integer value[53,54]
        value[5]: Comma[55,56] value=","
        value[6]: Function[56,79] name="color" name[56,61]
          value[0]: Ident[62,72] value="display-p3"
          value[1]: Whitespace[72,73] value=" "
          value[2]: Number[73,74] value=0 integer value[73,74]
          value[3]: Whitespace[74,75] value=" "
          value[4]: Number[75,76] value=0 integer value[75,76]
          value[5]: Whitespace[76,77] value=" "
          value[6]: Number[77,78] value=1 integer value[77,78]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(
    in display-p3,
    color(display-p3 1 0 0),
    color(display-p3 0 0 1)
  );
}

```

## prints {"mode":"minify"}: code

```
a{color:color(display-p3 .5 0 .5)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in display-p3,color(display-p3 1 0 0),color(display-p3 0 0 1))}
```
