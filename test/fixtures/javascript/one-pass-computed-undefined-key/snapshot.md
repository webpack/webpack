## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] [[15,16] name[16,25] ][25,26] :[26,27] num[28,29] }[30,31] ;[31,32] name[33,40] .[40,41] name[41,44] ([44,45] name[45,51] [[51,52] name[52,61] ][61,62] )[62,63] ;[63,64] end=65
```

## parses: tree

```
Program[0,65] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="var"
    declarations: VariableDeclarator[4,31]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[13,31]
        properties: Property[15,29] computed kind="init"
          key: Identifier[16,25] name="undefined"
          value: Literal[28,29] value=1 raw="1"
  body[1]: ExpressionStatement[33,64]
    expression: CallExpression[33,63]
      callee: MemberExpression[33,44]
        object: Identifier[33,40] name="console"
        property: Identifier[41,44] name="log"
      arguments: MemberExpression[45,62] computed
        object: Identifier[45,51] name="object"
        property: Identifier[52,61] name="undefined"
```

## prints {"mode":"beautify"}: code

```
var object = { [undefined]: 1 };
console.log(object[undefined]);
```

## prints {"mode":"minify"}: code

```
var object={[undefined]:1};console.log(object[undefined]);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var object={[void 0]:1};console.log(object[void 0]);
```

## prints {"mode":"minify","ecma":5,"compress":{},"mangle":false}: code

```
var object={undefined:1};console.log(object[void 0]);
```

## prints {"mode":"copy"}: code

```
var object = { [undefined]: 1 };
console.log(object[undefined]);

```

## prints {"mode":"minify","ecma":2020,"compress":{"ie8":true},"mangle":false}: code

```
var object={undefined:1};console.log(object[undefined]);
```

## prints {"mode":"minify","ecma":2020,"compress":{"computedProps":false},"mangle":false}: code

```
var object={[undefined]:1};console.log(object[void 0]);
```

## prints {"mode":"minify","ecma":2020,"compress":{"globalDefs":{"undefined":"undefined"}},"mangle":false}: code

```
var object={undefined:1};console.log(object[void 0]);
```

## prints {"mode":"minify","ecma":2020,"compress":{"globalDefs":{"other":1}},"mangle":false}: code

```
var object={[void 0]:1};console.log(object[void 0]);
```
