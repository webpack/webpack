## tokenizes: tokens

```
const[0,5] name[6,7] name[8,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body[0]: VariableDeclaration[0,7] kind="const"
    declarations: VariableDeclarator[6,7]
      id: Identifier[6,7] name="x"
  body[1]: ExpressionStatement[8,10]
    expression: Identifier[8,10] name="of"
```

## prints {"mode":"beautify"}: code

```
const x;
of;
```

## prints {"mode":"minify"}: code

```
const x;of;
```

## prints {"mode":"copy"}: code

```
const x
of

```
