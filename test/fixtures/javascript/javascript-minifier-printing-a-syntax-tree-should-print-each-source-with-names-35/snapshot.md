## tokenizes: tokens

```
([0,1] {[1,2] }[2,3] )[3,4] .[4,5] name[5,6] ;[6,7] ([8,9] {[9,10] }[10,11] =[12,13] name[14,15] )[15,16] ;[16,17] ([18,19] {[19,20] }[20,21] )[21,22] ?[23,24] num[25,26] :[27,28] num[29,30] ;[30,31] if[32,34] ([35,36] name[36,37] )[37,38] function[39,47] name[48,49] ([49,50] )[50,51] {[51,52] }[52,53] ;[54,55] if[56,58] ([59,60] name[60,61] )[61,62] {[63,64] name[65,68] name[69,70] =[71,72] num[73,74] ;[74,75] }[76,77] end=77
```

## parses: tree

```
Program[0,77] sourceType="script"
  body[0]: ExpressionStatement[0,7]
    expression: MemberExpression[0,6]
      object: ObjectExpression[1,3]
      property: Identifier[5,6] name="x"
  body[1]: ExpressionStatement[8,17]
    expression: AssignmentExpression[9,15] operator="="
      left: ObjectPattern[9,11]
      right: Identifier[14,15] name="a"
  body[2]: ExpressionStatement[18,31]
    expression: ConditionalExpression[18,30]
      test: ObjectExpression[19,21]
      consequent: Literal[25,26] value=1 raw="1"
      alternate: Literal[29,30] value=2 raw="2"
  body[3]: IfStatement[32,53]
    test: Identifier[36,37] name="a"
    consequent: FunctionDeclaration[39,53]
      id: Identifier[48,49] name="f"
      body: BlockStatement[51,53]
  body[4]: EmptyStatement[54,55]
  body[5]: IfStatement[56,77]
    test: Identifier[60,61] name="c"
    consequent: BlockStatement[63,77]
      body: VariableDeclaration[65,75] kind="let"
        declarations: VariableDeclarator[69,74]
          id: Identifier[69,70] name="x"
          init: Literal[73,74] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:39)
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
({}=a);if(a)function f(){}c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
({}=a);if(a)function f(){}c;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
({}=a);if(a)function f(){}c;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
/* p */
({}=a)
if(a)function f(){}c

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
({}=a);if(a)function f(){}c;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
({}=a);if(a)function f(){}c;
```
