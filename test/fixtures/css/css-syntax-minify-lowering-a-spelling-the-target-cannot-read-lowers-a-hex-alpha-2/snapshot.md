## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,15] comma[15,16] hash[16,25|17,25] right-parenthesis[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,26] name="color" name[2,7] value[8,26]
      value: Function[8,26] name="var" name[8,11]
        value[0]: Ident[12,15] value="--x"
        value[1]: Comma[15,16] value=","
        value[2]: Hash[16,25] value="7bffff80" name[17,25]
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--x, #7bffff80);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--x,#7bffff80)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{color:var(--x,rgba(123,255,255,.5))}
```

## prints {"mode":"copy"}: code

```
a{color:var(--x,#7bffff80)}
```
