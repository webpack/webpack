## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] {[13,14] name[15,21] :[21,22] function[23,31] ([32,33] name[33,38] )[38,39] {[40,41] name[42,49] .[49,50] name[50,53] ([53,54] typeof[54,60] name[61,66] )[66,67] ;[67,68] }[69,70] }[71,72] ;[72,73] name[74,80] .[80,81] name[81,87] ([87,88] name[88,94] .[94,95] name[95,101] )[101,102] ;[102,103] end=104
```

## parses: tree

```
Program[0,104] sourceType="module"
  body[0]: VariableDeclaration[0,73] kind="var"
    declarations: VariableDeclarator[4,72]
      id: Identifier[4,10] name="object"
      init: ObjectExpression[13,72]
        properties: Property[15,70] kind="init"
          key: Identifier[15,21] name="_value"
          value: FunctionExpression[23,70]
            params: Identifier[33,38] name="value"
            body: BlockStatement[40,70]
              body: ExpressionStatement[42,68]
                expression: CallExpression[42,67]
                  callee: MemberExpression[42,53]
                    object: Identifier[42,49] name="console"
                    property: Identifier[50,53] name="log"
                  arguments: UnaryExpression[54,66] prefix operator="typeof"
                    argument: Identifier[61,66] name="value"
  body[1]: ExpressionStatement[74,103]
    expression: CallExpression[74,102]
      callee: MemberExpression[74,87]
        object: Identifier[74,80] name="object"
        property: Identifier[81,87] name="_value"
      arguments: MemberExpression[88,101]
        object: Identifier[88,94] name="object"
        property: Identifier[95,101] name="_value"
```

## prints {"mode":"beautify"}: code

```
var object = {
  _value: function (value) {
    console.log(typeof value);
  },
};
object._value(object._value);
```

## prints {"mode":"minify"}: code

```
var object={_value:function(value){console.log(typeof value)}};object._value(object._value);
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"hoist_props":true,"reduce_vars":true,"toplevel":true,"unused":true},"mangle":false,"module":false}: code

```
var object={_value:function(value){console.log(typeof value)}}._value;object(object);
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"hoist_props":true,"reduce_vars":true,"toplevel":true,"unused":true},"mangle":{"properties":{"builtins":true,"reserved":["log"],"debug":"-x"}},"module":false,"ecma":2020}: code

```
var object={"_$_value$-x_":function(e){console.log(typeof e)}}["_$_value$-x_"];object(object);
```

## prints {"mode":"copy"}: code

```
var object = { _value: function (value) { console.log(typeof value); } };
object._value(object._value);

```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"hoist_props":true,"reduce_vars":true,"toplevel":true,"unused":true},"mangle":{"properties":{"builtins":true,"regex":{"regexp":"^_value$"},"debug":"-x"}},"module":false,"ecma":2020}: code

```
var object={"_$_value$-x_":function(e){console.log(typeof e)}}["_$_value$-x_"];object(object);
```
