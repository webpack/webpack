## tokenizes: tokens

```
name[0,5] =[6,7] num[8,9] ;[9,10] name[11,16] ([16,17] name[17,18] )[18,19] ;[19,20] name[21,26] .[26,27] name[27,28] ;[28,29] name[30,35] [[35,36] num[36,37] ][37,38] ;[38,39] name[40,45] ++/--[45,47] ;[47,48] name[49,54] instanceof[55,65] name[66,67] ;[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: Identifier[0,5] name="using"
      right: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,20]
    expression: CallExpression[11,19]
      callee: Identifier[11,16] name="using"
      arguments: Identifier[17,18] name="x"
  body[2]: ExpressionStatement[21,29]
    expression: MemberExpression[21,28]
      object: Identifier[21,26] name="using"
      property: Identifier[27,28] name="x"
  body[3]: ExpressionStatement[30,39]
    expression: MemberExpression[30,38] computed
      object: Identifier[30,35] name="using"
      property: Literal[36,37] value=0 raw="0"
  body[4]: ExpressionStatement[40,48]
    expression: UpdateExpression[40,47] operator="++"
      argument: Identifier[40,45] name="using"
  body[5]: ExpressionStatement[49,68]
    expression: BinaryExpression[49,67] operator="instanceof"
      left: Identifier[49,54] name="using"
      right: Identifier[66,67] name="x"
```

## prints {"mode":"beautify"}: code

```
using = 1;
using(x);
using.x;
using[0];
using++;
using instanceof x;
```

## prints {"mode":"minify"}: code

```
using=1;using(x);using.x;using[0];using++;using instanceof x;
```

## prints {"mode":"copy"}: code

```
using = 1; using(x); using.x; using[0]; using++; using instanceof x;
```
