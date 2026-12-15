## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,5|2,4] delim[5,6] delim[6,7] ident[7,8] comma[8,9] delim[9,10] delim[10,11] ident[11,12] right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,15] colon[15,16] ident[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[13,18]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,13] name="is" name[2,4]
      value[0]: Delim[5,6] value="*"
      value[1]: Delim[6,7] value="."
      value[2]: Ident[7,8] value="g"
      value[3]: Comma[8,9] value=","
      value[4]: Delim[9,10] value="*"
      value[5]: Delim[10,11] value="."
      value[6]: Ident[11,12] value="h"
    declarations: Declaration[14,17] name="b" name[14,15] value[16,17]
      value: Ident[16,17] value="c"
```

## prints {"mode":"beautify"}: code

```
a:is(*.g, *.h) {
  b: c;
}

```

## prints {"mode":"minify"}: code

```
a:is(.g,.h){b:c}
```

## prints {"mode":"copy"}: code

```
a:is(*.g,*.h){b:c}
```
