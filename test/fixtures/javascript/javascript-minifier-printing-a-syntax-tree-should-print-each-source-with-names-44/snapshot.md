## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[12,13] return[14,20] comment[21,29|23,27|21,23]/* name[30,31] ||[32,34] name[35,36] ;[36,37] return[38,44] comment[45,53|47,51|45,47]/* name[54,55] =[56,57] num[58,59] ;[59,60] return[61,67] comment[68,76|70,74|68,70]/* name[77,78] .[78,79] name[79,80] .[80,81] name[81,82] ([82,83] )[83,84] ;[84,85] return[86,92] comment[93,101|95,99|93,95]/* ([102,103] name[103,104] ,[104,105] name[106,107] )[107,108] ;[108,109] return[110,116] comment[117,125|119,123|117,119]/* name[126,127] [[127,128] num[128,129] ][129,130] }[131,132] end=132
```

## parses: tree

```
Program[0,132] sourceType="module"
  body: FunctionDeclaration[0,132]
    id: Identifier[9,10] name="h"
    body: BlockStatement[12,132]
      body[0]: ReturnStatement[14,37]
        argument: LogicalExpression[30,36] operator="||"
          left: Identifier[30,31] name="a"
          right: Identifier[35,36] name="b"
      body[1]: ReturnStatement[38,60]
        argument: AssignmentExpression[54,59] operator="="
          left: Identifier[54,55] name="a"
          right: Literal[58,59] value=1 raw="1"
      body[2]: ReturnStatement[61,85]
        argument: CallExpression[77,84]
          callee: MemberExpression[77,82]
            object: MemberExpression[77,80]
              object: Identifier[77,78] name="a"
              property: Identifier[79,80] name="b"
            property: Identifier[81,82] name="c"
      body[3]: ReturnStatement[86,109]
        argument: SequenceExpression[103,107]
          expressions[0]: Identifier[103,104] name="a"
          expressions[1]: Identifier[106,107] name="b"
      body[4]: ReturnStatement[110,130]
        argument: MemberExpression[126,130] computed
          object: Identifier[126,127] name="a"
          property: Literal[128,129] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function h() {
  return a || b;
  return a = 1;
  return a.b.c();
  return a, b;
  return a[0];
}
```

## prints {"mode":"minify"}: code

```
function h(){return a||b;return a=1;return a.b.c();return a,b;return a[0]}
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
function h(){/*! a */return a||b;/*! b */return a=1;/*! c */return a.b.c();/*! d */return a,b/*! e */;return a[0]}
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
function h(){/*! a */return a||b;/*! b */return a=1;/*! c */return a.b.c();/*! d */return a,b/*! e */;return a[0]}
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
function h(){/*! a */return a||b;/*! b */return a=1;/*! c */return a.b.c();/*! d */return a,b/*! e */;return a[0]}
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
function h(){/*! a */return a||b;/*! b */return a=1;/*! c */return a.b.c();/*! d */return a,b/*! e */
return a[0]}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
function h(){/*! a */return a||b;/*! b */return a=1;/*! c */return a.b.c();/*! d */return a,b/*! e */;return a[0]}
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
function h(){/*! a */return a||b;/*! b */return a=1;/*! c */return a.b.c();/*! d */return a,b/*! e */;return a[0]}
```

## prints {"mode":"copy"}: code

```
function h(){ return /*! a */ a || b; return /*! b */ a = 1; return /*! c */ a.b.c(); return /*! d */ (a, b); return /*! e */ a[0] }
```
