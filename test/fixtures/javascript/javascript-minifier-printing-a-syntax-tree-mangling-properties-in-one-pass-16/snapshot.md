## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,17] :[17,18] num[19,20] ,[20,21] name[22,28] :[28,29] num[30,31] }[32,33] ;[33,34] name[35,42] .[42,43] name[43,46] ([46,47] name[47,48] .[48,49] name[49,56] ,[56,57] name[58,59] .[59,60] name[60,66] )[66,67] ;[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: VariableDeclaration[0,34] kind="var"
    declarations: VariableDeclarator[4,33]
      id: Identifier[4,5] name="p"
      init: ObjectExpression[8,33]
        properties[0]: Property[10,20] kind="init"
          key: Identifier[10,17] name="zBazQux"
          value: Literal[19,20] value=3 raw="3"
        properties[1]: Property[22,31] kind="init"
          key: Identifier[22,28] name="zOther"
          value: Literal[30,31] value=4 raw="4"
  body[1]: ExpressionStatement[35,68]
    expression: CallExpression[35,67]
      callee: MemberExpression[35,46]
        object: Identifier[35,42] name="console"
        property: Identifier[43,46] name="log"
      arguments[0]: MemberExpression[47,56]
        object: Identifier[47,48] name="p"
        property: Identifier[49,56] name="zBazQux"
      arguments[1]: MemberExpression[58,66]
        object: Identifier[58,59] name="p"
        property: Identifier[60,66] name="zOther"
```

## prints {"mode":"beautify"}: code

```
var p = { zBazQux: 3, zOther: 4 };
console.log(p.zBazQux, p.zOther);
```

## prints {"mode":"minify"}: code

```
var p={zBazQux:3,zOther:4};console.log(p.zBazQux,p.zOther);
```

## prints {"mode":"minify","nameCache":{"props":{"props":{"$zFooBar":"x","$zBazQux":"o","$zOther":"p"}}},"compress":{},"mangle":{"cache":null,"properties":{"cache":{"props":{}}}}}: code

```
var p={o:3,u:4};console.log(p.o,p.u);
```

## prints {"mode":"copy"}: code

```
var p = { zBazQux: 3, zOther: 4 }; console.log(p.zBazQux, p.zOther);
```

## prints {"mode":"minify","nameCache":{"props":{"props":{"$zFooBar":"x","$zBazQux":"o"}}},"compress":{},"mangle":{"cache":null,"properties":{}}}: code

```
var p={o:3,u:4};console.log(p.o,p.u);
```
