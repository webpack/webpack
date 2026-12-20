## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,32|13,31]="any non esm syntax" )[32,33] end=33
```

## parses: tree

```
Program[0,33] sourceType="module"
  body: ExpressionStatement[0,33]
    expression: CallExpression[0,33]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: Literal[12,32] value="any non esm syntax" raw="'any non esm syntax'"
```

## prints {"mode":"beautify"}: code

```
console.log("any non esm syntax");
```

## prints {"mode":"copy"}: code

```
console.log('any non esm syntax')
```
