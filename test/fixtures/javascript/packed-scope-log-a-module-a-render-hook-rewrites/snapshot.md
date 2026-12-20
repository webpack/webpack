## tokenizes: tokens

```
const[0,5] name[6,11] =[12,13] num[14,16] ;[16,17] name[18,25] ([25,26] name[26,31] )[31,32] ;[32,33] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,11] name="value"
      init: Literal[14,16] value=42 raw="42"
  body[1]: ExpressionStatement[18,33]
    expression: CallExpression[18,32]
      callee: Identifier[18,25] name="consume"
      arguments: Identifier[26,31] name="value"
```

## prints {"mode":"beautify"}: code

```
const value = 42;
consume(value);
```

## prints {"mode":"minify"}: code

```
const value=42;consume(value);
```

## prints {"mode":"copy"}: code

```
const value = 42;
consume(value);

```
