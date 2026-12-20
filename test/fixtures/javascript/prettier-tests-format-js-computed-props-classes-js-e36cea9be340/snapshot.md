## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] [[12,13] string[13,16|14,15]="i" ][16,17] ([17,18] )[18,19] {[20,21] }[21,22] }[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,24]
    id: Identifier[6,7] name="c"
    body: ClassBody[8,24]
      body: MethodDefinition[12,22] computed kind="method"
        key: Literal[13,16] value="i" raw="\"i\""
        value: FunctionExpression[17,22]
          body: BlockStatement[20,22]
```

## prints {"mode":"beautify"}: code

```
class c {
  ["i"]() {}
}
```

## prints {"mode":"minify"}: code

```
class c{["i"](){}}
```

## prints {"mode":"copy"}: code

```
class c {
  ["i"]() {}
}

```
