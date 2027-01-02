## tokenizes: tokens

```
name[0,1] =[2,3] class[4,9] {[10,11] }[11,12] ;[12,13] name[14,15] =[16,17] class[18,23] name[24,25] extends[26,33] name[34,35] {[36,37] }[37,38] ;[38,39] name[40,41] =[42,43] ([44,45] class[45,50] {[51,52] }[52,53] )[53,54] .[54,55] name[55,59] ;[59,60] export[61,67] default[68,75] class[76,81] name[82,83] {[84,85] }[85,86] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: ClassExpression[4,12]
        body: ClassBody[10,12]
  body[1]: ExpressionStatement[14,39]
    expression: AssignmentExpression[14,38] operator="="
      left: Identifier[14,15] name="x"
      right: ClassExpression[18,38]
        id: Identifier[24,25] name="A"
        superClass: Identifier[34,35] name="B"
        body: ClassBody[36,38]
  body[2]: ExpressionStatement[40,60]
    expression: AssignmentExpression[40,59] operator="="
      left: Identifier[40,41] name="x"
      right: MemberExpression[44,59]
        object: ClassExpression[45,53]
          body: ClassBody[51,53]
        property: Identifier[55,59] name="name"
  body[3]: ExportDefaultDeclaration[61,86]
    declaration: ClassDeclaration[76,86]
      id: Identifier[82,83] name="A"
      body: ClassBody[84,86]
```

## prints {"mode":"beautify"}: code

```
x = class {};
x = class A extends B {};
x = class {}.name;
export default class A {}
```

## prints {"mode":"minify"}: code

```
x=class{};x=class A extends B{};x=class{}.name;export default class A{}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
x=class{},x=class extends B{},x=class{}.name;export default class s{}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
x=class{},x=class extends B{},x=class{}.name;export default class s{}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
x=class{},x=class extends B{},x=class{}.name;export default class A{}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
x=class{},x=class extends B{},x=(class{}).name
export default class s{}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
x=class{},x=class extends B{},x=class{}.name;export default class s{}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
x=class{},x=class extends B{},x=class{}.name;export default class s{}
```

## prints {"mode":"copy"}: code

```
x = class {}; x = class A extends B {}; x = (class {}).name; export default class A {}
```
