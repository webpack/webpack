## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] }[14,15] ;[15,16] name[17,23] [[23,24] name[24,33] ][33,34] =[35,36] num[37,38] ;[38,39] name[40,47] .[47,48] name[48,51] ([51,52] name[52,58] [[58,59] name[59,68] ][68,69] )[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[13,15]
  body[1]: ExpressionStatement[17,39]
    expression: AssignmentExpression[17,38] operator="="
      left: MemberExpression[17,34] computed
        object: Identifier[17,23] name="object"
        property: Identifier[24,33] name="undefined"
      right: Literal[37,38] value=1 raw="1"
  body[2]: ExpressionStatement[40,71]
    expression: CallExpression[40,70]
      callee: MemberExpression[40,51]
        object: Identifier[40,47] name="console"
        property: Identifier[48,51] name="log"
      arguments: MemberExpression[52,69] computed
        object: Identifier[52,58] name="object"
        property: Identifier[59,68] name="undefined"
```

## prints {"mode":"beautify"}: code

```
var object = {};
object[undefined] = 1;
console.log(object[undefined]);
```

## prints {"mode":"minify"}: code

```
var object={};object[undefined]=1;console.log(object[undefined]);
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
var object = {};
object[undefined] = 1;
console.log(object[undefined]);

```
