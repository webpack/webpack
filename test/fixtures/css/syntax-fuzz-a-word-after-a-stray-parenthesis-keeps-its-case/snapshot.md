## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,11] colon[11,12] right-parenthesis[12,13] ident[13,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[0,19]
    declarations: Declaration[1,19] name="transition" name[1,11] value[12,19]
      value[0]: RightParenthesis[12,13] value=")"
      value[1]: Ident[13,19] value="NORMaL"
```

## prints {"mode":"beautify"}: code

```
 {
  transition: )NORMaL;
}

```

## prints {"mode":"minify"}: code

```
{transition:)NORMaL}
```

## prints {"mode":"copy"}: code

```
{transition:)NORMaL
```
