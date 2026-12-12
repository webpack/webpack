## tokenizes: tokens

```
name[0,3] :[3,4] {[5,6] name[7,10] ([10,11] )[11,12] ;[12,13] }[14,15] name[16,17] =[18,19] {[20,21] name[22,23] :[23,24] {[25,26] name[27,28] :[28,29] num[30,31] }[32,33] }[34,35] ;[35,36] {[37,38] {[39,40] }[41,42] }[43,44] name[45,46] =[47,48] function[49,57] ([58,59] )[59,60] {[61,62] return[63,69] num[70,71] ;[71,72] }[73,74] ;[74,75] end=75
```

## parses: tree

```
Program[0,75] sourceType="module"
  body[0]: LabeledStatement[0,15]
    label: Identifier[0,3] name="foo"
    body: BlockStatement[5,15]
      body: ExpressionStatement[7,13]
        expression: CallExpression[7,12]
          callee: Identifier[7,10] name="bar"
  body[1]: ExpressionStatement[16,36]
    expression: AssignmentExpression[16,35] operator="="
      left: Identifier[16,17] name="x"
      right: ObjectExpression[20,35]
        properties: Property[22,33] kind="init"
          key: Identifier[22,23] name="a"
          value: ObjectExpression[25,33]
            properties: Property[27,31] kind="init"
              key: Identifier[27,28] name="b"
              value: Literal[30,31] value=1 raw="1"
  body[2]: BlockStatement[37,44]
    body: BlockStatement[39,42]
  body[3]: ExpressionStatement[45,75]
    expression: AssignmentExpression[45,74] operator="="
      left: Identifier[45,46] name="y"
      right: FunctionExpression[49,74]
        body: BlockStatement[61,74]
          body: ReturnStatement[63,72]
            argument: Literal[70,71] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
foo: {
  bar();
}
x = { a: { b: 1 } };
{
  {}
}
y =
  function() {
    return 1;
  };
```

## prints {"mode":"minify"}: code

```
foo:{bar()}x={a:{b:1}};{{}}y=function(){return 1};
```

## prints {"mode":"copy"}: code

```
foo: { bar(); } x = { a: { b: 1 } }; { { } } y = function () { return 1; };
```
