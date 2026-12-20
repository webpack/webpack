## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] ident[8,14] comma[14,15] whitespace[15,16] comment[16,23|18,21|16,18]/* comment[23,30|25,28|23,25]/* whitespace[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="p" name[2,3] value[4,32]
      value: Function[4,32] name="var" name[4,7]
        value[0]: Ident[8,14] value="--name"
        value[1]: Comma[14,15] value=","
        value[2]: Whitespace[15,16] value=" "
        value[3]: Whitespace[30,31] value=" "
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
a{p:var(--name, /* 1 *//* 2 */ )}
```
