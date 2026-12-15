## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] comma[16,17] percentage[17,21|17,20]integer comma[21,22] percentage[22,25|22,24]integer right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="x" name[2,3] value[4,26]
      value: Function[4,26] name="hsl" name[4,7]
        value[0]: Function[8,16] name="var" name[8,11]
          value: Ident[12,15] value="--h"
        value[1]: Comma[16,17] value=","
        value[2]: Percentage[17,21] value=100 integer value[17,20]
        value[3]: Comma[21,22] value=","
        value[4]: Percentage[22,25] value=50 integer value[22,24]
```

## prints {"mode":"beautify"}: code

```
a {
  x: hsl(var(--h), 100%, 50%);
}

```

## prints {"mode":"minify"}: code

```
a{x:hsl(var(--h),100%,50%)}
```

## prints {"mode":"copy"}: code

```
a{x:hsl(var(--h),100%,50%)}
```
