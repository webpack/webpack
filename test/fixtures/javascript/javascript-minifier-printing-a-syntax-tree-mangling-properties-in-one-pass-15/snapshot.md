## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,17] :[17,18] num[19,20] ,[20,21] name[22,29] :[29,30] num[31,32] }[33,34] ;[34,35] name[36,43] .[43,44] name[44,47] ([47,48] name[48,49] .[49,50] name[50,57] ,[57,58] name[59,60] .[60,61] name[61,68] )[68,69] ;[69,70] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body[0]: VariableDeclaration[0,35] kind="var"
    declarations: VariableDeclarator[4,34]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,34]
        properties[0]: Property[10,20] kind="init"
          key: Identifier[10,17] name="zFooBar"
          value: Literal[19,20] value=1 raw="1"
        properties[1]: Property[22,32] kind="init"
          key: Identifier[22,29] name="zBazQux"
          value: Literal[31,32] value=2 raw="2"
  body[1]: ExpressionStatement[36,70]
    expression: CallExpression[36,69]
      callee: MemberExpression[36,47]
        object: Identifier[36,43] name="console"
        property: Identifier[44,47] name="log"
      arguments[0]: MemberExpression[48,57]
        object: Identifier[48,49] name="o"
        property: Identifier[50,57] name="zFooBar"
      arguments[1]: MemberExpression[59,68]
        object: Identifier[59,60] name="o"
        property: Identifier[61,68] name="zBazQux"
```

## prints {"mode":"beautify"}: code

```
var o = { zFooBar: 1, zBazQux: 2 };
console.log(o.zFooBar, o.zBazQux);
```

## prints {"mode":"minify"}: code

```
var o={zFooBar:1,zBazQux:2};console.log(o.zFooBar,o.zBazQux);
```

## prints {"mode":"minify","nameCache":{"props":{"props":{"$zFooBar":"x","$zBazQux":"o"}}},"compress":{},"mangle":{"cache":null,"properties":{"cache":{"props":{}}}}}: code

```
var o={o:1,B:2};console.log(o.o,o.B);
```

## prints {"mode":"copy"}: code

```
var o = { zFooBar: 1, zBazQux: 2 }; console.log(o.zFooBar, o.zBazQux);
```

## prints {"mode":"minify","nameCache":{"props":{"props":{"$zFooBar":"x"}}},"compress":{},"mangle":{"cache":null,"properties":{}}}: code

```
var o={x:1,o:2};console.log(o.x,o.o);
```
