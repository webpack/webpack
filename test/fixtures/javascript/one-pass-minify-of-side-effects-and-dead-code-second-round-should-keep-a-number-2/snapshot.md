## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] name[6,16] ;[16,17] name[17,18] .[18,19] name[19,25] =[25,26] {[26,27] name[27,36] :[36,37] num[37,38] }[38,39] ;[39,40] name[40,47] .[47,48] name[48,51] ([51,52] name[52,58] .[58,59] name[59,68] )[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,5] name="g"
      init: Identifier[6,16] name="globalThis"
  body[1]: ExpressionStatement[17,40]
    expression: AssignmentExpression[17,39] operator="="
      left: MemberExpression[17,25]
        object: Identifier[17,18] name="g"
        property: Identifier[19,25] name="Number"
      right: ObjectExpression[26,39]
        properties: Property[27,38] kind="init"
          key: Identifier[27,36] name="MIN_VALUE"
          value: Literal[37,38] value=1 raw="1"
  body[2]: ExpressionStatement[40,69]
    expression: CallExpression[40,69]
      callee: MemberExpression[40,51]
        object: Identifier[40,47] name="console"
        property: Identifier[48,51] name="log"
      arguments: MemberExpression[52,68]
        object: Identifier[52,58] name="Number"
        property: Identifier[59,68] name="MIN_VALUE"
```

## prints {"mode":"beautify"}: code

```
var g = globalThis;
g.Number = { MIN_VALUE: 1 };
console.log(Number.MIN_VALUE);
```

## prints {"mode":"minify"}: code

```
var g=globalThis;g.Number={MIN_VALUE:1};console.log(Number.MIN_VALUE);
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
var g=globalThis;g.Number={MIN_VALUE:1},console.log(Number.MIN_VALUE);
```

## prints {"mode":"copy"}: code

```
var g=globalThis;g.Number={MIN_VALUE:1};console.log(Number.MIN_VALUE)
```
