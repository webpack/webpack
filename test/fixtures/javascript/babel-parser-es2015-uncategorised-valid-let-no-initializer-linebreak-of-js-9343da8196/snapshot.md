## tokenizes: tokens

```
name[0,3] name[4,5] name[6,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body[0]: VariableDeclaration[0,5] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: ExpressionStatement[6,8]
    expression: Identifier[6,8] name="of"
```

## prints {"mode":"beautify"}: code

```
let x;
of;
```

## prints {"mode":"minify"}: code

```
let x;of;
```

## prints {"mode":"copy"}: code

```
let x
of

```
