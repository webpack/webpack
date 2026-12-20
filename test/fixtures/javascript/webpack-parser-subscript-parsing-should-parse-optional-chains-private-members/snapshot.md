## tokenizes: tokens

```
name[0,1] ?.[1,3] name[3,4] ;[4,5] name[6,7] ?.[7,9] [[9,10] name[10,11] ][11,12] ;[12,13] name[14,15] ?.[15,17] ([17,18] )[18,19] ;[19,20] name[21,22] =[23,24] name[25,26] ([26,27] name[27,28] ,[28,29] name[30,31] ,[31,32] )[32,33] ;[33,34] name[35,38] `[38,39] template[39,40] ${[40,42] num[42,43] }[43,44] template[44,44] `[44,45] ;[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: ChainExpression[0,4]
      expression: MemberExpression[0,4] optional
        object: Identifier[0,1] name="a"
        property: Identifier[3,4] name="b"
  body[1]: ExpressionStatement[6,13]
    expression: ChainExpression[6,12]
      expression: MemberExpression[6,12] computed optional
        object: Identifier[6,7] name="a"
        property: Identifier[10,11] name="b"
  body[2]: ExpressionStatement[14,20]
    expression: ChainExpression[14,19]
      expression: CallExpression[14,19] optional
        callee: Identifier[14,15] name="a"
  body[3]: ExpressionStatement[21,34]
    expression: AssignmentExpression[21,33] operator="="
      left: Identifier[21,22] name="x"
      right: CallExpression[25,33]
        callee: Identifier[25,26] name="f"
        arguments[0]: Identifier[27,28] name="a"
        arguments[1]: Identifier[30,31] name="b"
  body[4]: ExpressionStatement[35,46]
    expression: TaggedTemplateExpression[35,45]
      tag: Identifier[35,38] name="tag"
      quasi: TemplateLiteral[38,45]
        quasis[0]: TemplateElement[39,40] value={"raw":"x","cooked":"x"}
        quasis[1]: TemplateElement[44,44] value={"raw":"","cooked":""} tail
        expressions: Literal[42,43] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
a?.b;
a?.[b];
a?.();
x = f(a, b);
tag`x${1}`;
```

## prints {"mode":"minify"}: code

```
a?.b;a?.[b];a?.();x=f(a,b);tag`x${1}`;
```

## prints {"mode":"copy"}: code

```
a?.b; a?.[b]; a?.(); x = f(a, b,); tag`x${1}`;
```
