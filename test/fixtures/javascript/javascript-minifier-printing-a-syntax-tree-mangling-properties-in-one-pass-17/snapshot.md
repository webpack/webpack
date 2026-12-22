## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,11] :[11,12] num[12,13] ,[13,14] name[14,18] :[18,19] num[19,20] }[20,21] ;[21,22] name[22,29] .[29,30] name[30,33] ([33,34] name[34,35] .[35,36] name[36,40] ,[40,41] name[41,42] .[42,43] name[43,47] )[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: VariableDeclaration[0,22] kind="var"
    declarations: VariableDeclarator[4,21]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[6,21]
        properties[0]: Property[7,13] kind="init"
          key: Identifier[7,11] name="zFoo"
          value: Literal[12,13] value=1 raw="1"
        properties[1]: Property[14,20] kind="init"
          key: Identifier[14,18] name="zQux"
          value: Literal[19,20] value=2 raw="2"
  body[1]: ExpressionStatement[22,48]
    expression: CallExpression[22,48]
      callee: MemberExpression[22,33]
        object: Identifier[22,29] name="console"
        property: Identifier[30,33] name="log"
      arguments[0]: MemberExpression[34,40]
        object: Identifier[34,35] name="o"
        property: Identifier[36,40] name="zFoo"
      arguments[1]: MemberExpression[41,47]
        object: Identifier[41,42] name="o"
        property: Identifier[43,47] name="zQux"
```

## prints {"mode":"beautify"}: code

```
var o = { zFoo: 1, zQux: 2 };
console.log(o.zFoo, o.zQux);
```

## prints {"mode":"minify"}: code

```
var o={zFoo:1,zQux:2};console.log(o.zFoo,o.zQux);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}},"nameCache":{"props":{"props":{"$zFoo":"zQux","$zQux":"o"}},"vars":{"props":{}}}}: code

```
var o={o:1,u:2};console.log(o.o,o.u);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_cache":true}},"nameCache":{"props":{"props":{"$zFoo":"q"}},"vars":{"props":{}}}}: code

```
var o={q:1,zQux:2};console.log(o.q,o.zQux);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"debug":true,"reserved":["_$zFoo$_"]}}}: code

```
var o={o:1,_$zQux$_:2};console.log(o.o,o._$zQux$_);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"cache":{"props":{}}}},"nameCache":{"props":{"props":{"$zFoo":"o","$zQux":"l"}},"vars":{"props":{}}}}: code

```
var o={o:1,u:2};console.log(o.o,o.u);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":true},"nameCache":{"vars":{"props":{}},"props":{"props":{"$zFoo":"o","$zQux":"l"}}}}: code

```
var o={o:1,l:2};console.log(o.o,o.l);
```

## prints {"mode":"copy"}: code

```
var o={zFoo:1,zQux:2};console.log(o.zFoo,o.zQux)
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{}},"nameCache":{"props":{"props":{"$zFoo":"zQux"}}}}: code

```
var o={zQux:1,o:2};console.log(o.zQux,o.o);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{"only_cache":true}},"nameCache":{"props":{"props":{"$zFoo":"q"}}}}: code

```
var o={q:1,zQux:2};console.log(o.q,o.zQux);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":{}},"nameCache":{"props":{"props":{"zFoo":"x"}}}}: code

```
var o={o:1,u:2};console.log(o.o,o.u);
```

## prints {"mode":"minify","compress":{},"mangle":{"properties":true},"nameCache":{"vars":{}}}: code

```
var o={o:1,u:2};console.log(o.o,o.u);
```
