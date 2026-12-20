## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ?[6,7] name[8,9] :[10,11] import[12,18] ([18,19] string[19,22|20,21]="c" )[22,23] ;[23,24] name[25,26] =[27,28] name[29,30] +/-[31,32] import[33,39] ([39,40] string[40,43|41,42]="c" )[43,44] ;[44,45] name[46,47] =[48,49] name[50,51] ?[52,53] name[54,55] :[56,57] name[58,59] `[59,60] template[60,61] `[61,62] ;[62,63] end=63
```

## parses: tree

```
Program[0,63] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: AssignmentExpression[0,23] operator="="
      left: Identifier[0,1] name="x"
      right: ConditionalExpression[4,23]
        test: Identifier[4,5] name="a"
        consequent: Identifier[8,9] name="b"
        alternate: ImportExpression[12,23]
          source: Literal[19,22] value="c" raw="'c'"
  body[1]: ExpressionStatement[25,45]
    expression: AssignmentExpression[25,44] operator="="
      left: Identifier[25,26] name="x"
      right: BinaryExpression[29,44] operator="+"
        left: Identifier[29,30] name="a"
        right: ImportExpression[33,44]
          source: Literal[40,43] value="c" raw="'c'"
  body[2]: ExpressionStatement[46,63]
    expression: AssignmentExpression[46,62] operator="="
      left: Identifier[46,47] name="x"
      right: ConditionalExpression[50,62]
        test: Identifier[50,51] name="a"
        consequent: Identifier[54,55] name="b"
        alternate: TaggedTemplateExpression[58,62]
          tag: Identifier[58,59] name="c"
          quasi: TemplateLiteral[59,62]
            quasis: TemplateElement[60,61] value={"raw":"d","cooked":"d"} tail
```

## prints {"mode":"beautify"}: code

```
x = a ? b : import("c");
x = a + import("c");
x = a ? b : c`d`;
```

## prints {"mode":"minify"}: code

```
x=a?b:import("c");x=a+import("c");x=a?b:c`d`;
```

## prints {"mode":"copy"}: code

```
x = a ? b : import('c'); x = a + import('c'); x = a ? b : c`d`;
```
