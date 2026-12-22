## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] name[6,7] ++/--[7,9] ;[9,10] throw[10,15] name[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: ExpressionStatement[6,10]
    expression: UpdateExpression[6,9] operator="++"
      argument: Identifier[6,7] name="x"
  body[2]: ThrowStatement[10,17]
    argument: Identifier[16,17] name="x"
```

## prints {"mode":"beautify"}: code

```
var x;
x++;
throw x;
```

## prints {"mode":"minify"}: code

```
var x;x++;throw x;
```

## prints {"mode":"copy"}: code

```
var x;x++;throw x
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var x;x++;throw x;
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
var x;throw++x;
```
