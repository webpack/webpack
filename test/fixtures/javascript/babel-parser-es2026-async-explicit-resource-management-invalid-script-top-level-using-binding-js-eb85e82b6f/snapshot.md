## tokenizes: tokens

```
name[0,5] name[6,11] name[12,13] =[14,15] name[16,19] ([19,20] )[20,21] ;[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: VariableDeclaration[0,22] kind="await using"
    declarations: VariableDeclarator[12,21]
      id: Identifier[12,13] name="x"
      init: CallExpression[16,21]
        callee: Identifier[16,19] name="bar"
```

## prints {"mode":"beautify"}: code

```
await using x = bar();
```

## prints {"mode":"minify"}: code

```
await using x=bar();
```

## prints {"mode":"copy"}: code

```
await using x = bar();

```
