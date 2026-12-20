## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] name[8,12] ([12,13] )[13,14] ;[14,15] name[16,22] .[22,23] name[23,37] ([37,38] name[38,39] )[39,40] ;[40,41] name[42,46] ([46,47] name[47,48] .[48,49] name[49,53] )[53,54] ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="var"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,5] name="o"
      init: CallExpression[8,14]
        callee: Identifier[8,12] name="read"
  body[1]: ExpressionStatement[16,41]
    expression: CallExpression[16,40]
      callee: MemberExpression[16,37]
        object: Identifier[16,22] name="Object"
        property: Identifier[23,37] name="defineProperty"
      arguments: Identifier[38,39] name="o"
  body[2]: ExpressionStatement[42,55]
    expression: CallExpression[42,54]
      callee: Identifier[42,46] name="sink"
      arguments: MemberExpression[47,53]
        object: Identifier[47,48] name="o"
        property: Identifier[49,53] name="zKey"
```

## prints {"mode":"beautify"}: code

```
var o = read();
Object.defineProperty(o);
sink(o.zKey);
```

## prints {"mode":"minify"}: code

```
var o=read();Object.defineProperty(o);sink(o.zKey);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{}}}: code

```
var o=read();Object.defineProperty(o),sink(o.o);
```

## prints {"mode":"copy"}: code

```
var o = read(); Object.defineProperty(o); sink(o.zKey);
```
