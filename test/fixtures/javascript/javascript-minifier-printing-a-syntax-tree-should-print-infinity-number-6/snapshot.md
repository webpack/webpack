## tokenizes: tokens

```
var[0,3] name[4,5] ;[5,6] name[6,7] =[7,8] name[8,14] .[14,15] name[15,32] ;[32,33] for[33,36] ([36,37] var[37,40] name[41,42] in[43,45] name[46,52] .[52,53] name[53,70] )[70,71] ;[71,72] name[72,79] .[79,80] name[80,83] ([83,84] name[84,85] )[85,86] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="var"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
  body[1]: ExpressionStatement[6,33]
    expression: AssignmentExpression[6,32] operator="="
      left: Identifier[6,7] name="x"
      right: MemberExpression[8,32]
        object: Identifier[8,14] name="Number"
        property: Identifier[15,32] name="POSITIVE_INFINITY"
  body[2]: ForInStatement[33,72]
    left: VariableDeclaration[37,42] kind="var"
      declarations: VariableDeclarator[41,42]
        id: Identifier[41,42] name="k"
    right: MemberExpression[46,70]
      object: Identifier[46,52] name="Number"
      property: Identifier[53,70] name="NEGATIVE_INFINITY"
    body: EmptyStatement[71,72]
  body[3]: ExpressionStatement[72,86]
    expression: CallExpression[72,86]
      callee: MemberExpression[72,83]
        object: Identifier[72,79] name="console"
        property: Identifier[80,83] name="log"
      arguments: Identifier[84,85] name="x"
```

## prints {"mode":"beautify"}: code

```
var x;
x = Number.POSITIVE_INFINITY;
for (var k in Number.NEGATIVE_INFINITY) ;
console.log(x);
```

## prints {"mode":"minify"}: code

```
var x;x=Number.POSITIVE_INFINITY;for(var k in Number.NEGATIVE_INFINITY);console.log(x);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var x=1/0;for(var k in-1/0);console.log(x);
```

## prints {"mode":"copy"}: code

```
var x;x=Number.POSITIVE_INFINITY;for(var k in Number.NEGATIVE_INFINITY);console.log(x)
```
