## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] comma[14,15] comment[15,22|17,20|15,17]/* comment[22,29|24,27|22,24]/* right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="p" name[2,3] value[4,30]
      value: Function[4,30] name="var" name[4,7]
        value[0]: Ident[8,14] value="--name"
        value[1]: Comma[14,15] value=","
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(--name, /* 1 */ /* 2 */);
}

```

## prints {"mode":"minify"}: code

```
a{p:var(--name,)}
```

## prints {"mode":"copy"}: code

```
a{p:var(--name,/* 1 *//* 2 */)}
```
