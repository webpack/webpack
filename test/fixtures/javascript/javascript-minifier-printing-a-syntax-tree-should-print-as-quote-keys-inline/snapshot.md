## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,8] :[8,9] num[9,10] }[10,11] ;[11,12] name[12,19] .[19,20] name[20,23] ([23,24] name[24,25] .[25,26] name[26,27] )[27,28] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,11]
        properties: Property[7,10] kind="init"
          key: Identifier[7,8] name="a"
          value: Literal[9,10] value=1 raw="1"
  body[1]: ExpressionStatement[12,28]
    expression: CallExpression[12,28]
      callee: MemberExpression[12,23]
        object: Identifier[12,19] name="console"
        property: Identifier[20,23] name="log"
      arguments: MemberExpression[24,27]
        object: Identifier[24,25] name="o"
        property: Identifier[26,27] name="a"
```

## prints {"mode":"beautify"}: code

```
var o = { a: 1 };
console.log(o.a);
```

## prints {"mode":"minify"}: code

```
var o={a:1};console.log(o.a);
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"quote_keys":true}}: code

```
var o={"a":1};console.log(o.a);
```

## prints {"mode":"copy"}: code

```
var o={a:1};console.log(o.a)
```
