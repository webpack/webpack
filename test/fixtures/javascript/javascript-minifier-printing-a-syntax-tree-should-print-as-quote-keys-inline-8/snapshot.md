## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] name[9,10] )[10,11] ,[11,12] name[13,14] =[15,16] name[17,18] .[18,19] name[19,20] ;[20,21] name[22,23] ([23,24] name[24,25] ,[25,26] ([27,28] name[28,29] )[29,30] ,[30,31] new[32,35] ([36,37] name[37,38] )[38,39] )[39,40] ;[40,41] ([42,43] name[43,44] )[44,45] `[45,46] template[46,47] `[47,48] end=48
```

## parses: tree

```
Program[0,48] sourceType="module"
  body[0]: VariableDeclaration[0,21] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,5] name="a"
      init: Identifier[9,10] name="b"
    declarations[1]: VariableDeclarator[13,20]
      id: Identifier[13,14] name="c"
      init: MemberExpression[17,20]
        object: Identifier[17,18] name="d"
        property: Identifier[19,20] name="e"
  body[1]: ExpressionStatement[22,41]
    expression: CallExpression[22,40]
      callee: Identifier[22,23] name="f"
      arguments[0]: Identifier[24,25] name="a"
      arguments[1]: Identifier[28,29] name="g"
      arguments[2]: NewExpression[32,39]
        callee: Identifier[37,38] name="h"
  body[2]: ExpressionStatement[42,48]
    expression: TaggedTemplateExpression[42,48]
      tag: Identifier[43,44] name="i"
      quasi: TemplateLiteral[45,48]
        quasis: TemplateElement[46,47] value={"raw":"x","cooked":"x"} tail
```

## prints {"mode":"beautify"}: code

```
var a = b, c = d.e;
f(a, g, new h());
i`x`;
```

## prints {"mode":"minify"}: code

```
var a=b,c=d.e;f(a,g,new h);i`x`;
```

## prints {"mode":"minify","inlinesNames":true}: code

```
var a=b,c=d.e;f(a,g,new h);i`x`;
```

## prints {"mode":"copy"}: code

```
var a = (b), c = d.e; f(a, (g), new (h)); (i)`x`
```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"module","module":true}: code

```
var a=b;d.e,f(a,g,new h),i`x`;
```
