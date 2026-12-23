## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[22,23] :[23,24] name[25,26] =>[27,29] {[30,31] name[48,55] .[55,56] name[56,59] ([59,60] name[60,61] )[61,62] ;[62,63] }[76,77] }[86,87] ;[87,88] name[97,98] .[98,99] name[99,100] ([100,101] name[101,102] .[102,103] name[103,104] )[104,105] ;[105,106] end=107
```

## parses: tree

```
Program[0,107] sourceType="module"
  body[0]: VariableDeclaration[0,88] kind="var"
    declarations: VariableDeclarator[4,87]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,87]
        properties: Property[22,77] kind="init"
          key: Identifier[22,23] name="f"
          value: ArrowFunctionExpression[25,77]
            params: Identifier[25,26] name="x"
            body: BlockStatement[30,77]
              body: ExpressionStatement[48,63]
                expression: CallExpression[48,62]
                  callee: MemberExpression[48,59]
                    object: Identifier[48,55] name="console"
                    property: Identifier[56,59] name="log"
                  arguments: Identifier[60,61] name="x"
  body[1]: ExpressionStatement[97,106]
    expression: CallExpression[97,105]
      callee: MemberExpression[97,100]
        object: Identifier[97,98] name="o"
        property: Identifier[99,100] name="f"
      arguments: MemberExpression[101,104]
        object: Identifier[101,102] name="o"
        property: Identifier[103,104] name="f"
```

## prints {"mode":"beautify"}: code

```
var o = {
  f: (x) => {
    console.log(x);
  },
};
o.f(o.f);
```

## prints {"mode":"minify"}: code

```
var o={f:x=>{console.log(x)}};o.f(o.f);
```

## prints {"mode":"minify","compress":{"defaults":false,"collapse_vars":true,"hoist_props":true,"reduce_vars":true,"toplevel":true,"unused":true},"mangle":false}: code

```
var o={f:x=>{console.log(x)}}.f;o(o);
```

## prints {"mode":"copy"}: code

```
var o = {
            f: x => {
                console.log(x);
            }
        };
        o.f(o.f);

```
