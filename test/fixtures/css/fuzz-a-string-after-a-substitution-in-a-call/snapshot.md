## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] colon[2,3] function[3,9|3,8] function[9,13|9,12] ident[13,16] right-parenthesis[16,17] error[18,18]:eof-in-string string[17,18|18,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[0,18]
    declarations: Declaration[1,18] name="a" name[1,2] value[3,18]
      value: Function[3,18] name="acalc" name[3,8]
        value[0]: Function[9,17] name="var" name[9,12]
          value: Ident[13,16] value="--x"
        value[1]: String[17,18] value[18,18]
```

## parses: errors

```
error[18,18]:eof-in-string
```

## prints {"mode":"beautify"}: code

```
 {
  a: acalc(var(--x) '');
}

```

## prints {"mode":"minify"}: code

```
{a:acalc(var(--x)"")}
```

## prints {"mode":"copy"}: code

```
{a:acalc(var(--x)'
```
