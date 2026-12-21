## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[22,23] :[23,24] function[25,33] ([33,34] name[34,35] )[35,36] {[37,38] name[55,62] .[62,63] name[63,66] ([66,67] name[67,68] )[68,69] ;[69,70] }[83,84] }[93,94] ;[94,95] name[104,105] .[105,106] name[106,107] ([107,108] name[108,109] .[109,110] name[110,111] )[111,112] ;[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: VariableDeclaration[0,95] kind="var"
    declarations: VariableDeclarator[4,94]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,94]
        properties: Property[22,84] kind="init"
          key: Identifier[22,23] name="f"
          value: FunctionExpression[25,84]
            params: Identifier[34,35] name="x"
            body: BlockStatement[37,84]
              body: ExpressionStatement[55,70]
                expression: CallExpression[55,69]
                  callee: MemberExpression[55,66]
                    object: Identifier[55,62] name="console"
                    property: Identifier[63,66] name="log"
                  arguments: Identifier[67,68] name="x"
  body[1]: ExpressionStatement[104,113]
    expression: CallExpression[104,112]
      callee: MemberExpression[104,107]
        object: Identifier[104,105] name="o"
        property: Identifier[106,107] name="f"
      arguments: MemberExpression[108,111]
        object: Identifier[108,109] name="o"
        property: Identifier[110,111] name="f"
```

## prints {"mode":"beautify"}: code

```
var o = {
  f: function (x) {
    console.log(x);
  },
};
o.f(o.f);
```

## prints {"mode":"minify"}: code

```
var o={f:function(x){console.log(x)}};o.f(o.f);
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"hoist_props":true,"reduce_vars":true,"toplevel":true,"unused":true},"mangle":false}: code

```
var o={f:function(x){console.log(x)}}.f;o(o);
```

## prints {"mode":"copy"}: code

```
var o = {
            f: function(x) {
                console.log(x);
            }
        };
        o.f(o.f);

```
