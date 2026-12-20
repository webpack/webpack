## tokenizes: tokens

```
name[0,7] name[8,11] name[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: ExpressionStatement[0,7]
    expression: Identifier[0,7] name="declare"
  body[1]: VariableDeclaration[8,14] kind="let"
    declarations: VariableDeclarator[12,13]
      id: Identifier[12,13] name="x"
```

## prints {"mode":"beautify"}: code

```
declare;
let x;
```

## prints {"mode":"minify"}: code

```
declare;let x;
```

## prints {"mode":"copy"}: code

```
declare
let x;

```
