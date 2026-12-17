## tokenizes: tokens

```
new[0,3] ([4,5] import[5,11] ([11,12] string[12,17|13,16]="foo" )[17,18] )[18,19] ([19,20] )[20,21] ;[21,22] new[23,26] ([27,28] import[28,34] ([34,35] string[35,40|36,39]="foo" )[40,41] .[41,42] name[42,45] )[45,46] ([46,47] )[47,48] ;[48,49] new[50,53] ([54,55] import[55,61] ([61,62] string[62,67|63,66]="foo" )[67,68] `[68,69] template[69,72] `[72,73] )[73,74] ([74,75] )[75,76] ;[76,77] end=78
```

## parses: tree

```
Program[0,78] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: NewExpression[0,21]
      callee: ImportExpression[5,18]
        source: Literal[12,17] value="foo" raw="\"foo\""
  body[1]: ExpressionStatement[23,49]
    expression: NewExpression[23,48]
      callee: MemberExpression[28,45]
        object: ImportExpression[28,41]
          source: Literal[35,40] value="foo" raw="\"foo\""
        property: Identifier[42,45] name="bar"
  body[2]: ExpressionStatement[50,77]
    expression: NewExpression[50,76]
      callee: TaggedTemplateExpression[55,73]
        tag: ImportExpression[55,68]
          source: Literal[62,67] value="foo" raw="\"foo\""
        quasi: TemplateLiteral[68,73]
          quasis: TemplateElement[69,72] value={"raw":"bar","cooked":"bar"} tail
```

## prints {"mode":"beautify"}: code

```
new (import("foo"))();
new (import("foo").bar)();
new (import("foo")`bar`)();
```

## prints {"mode":"minify"}: code

```
new(import("foo"));new(import("foo").bar);new(import("foo")`bar`);
```

## prints {"mode":"copy"}: code

```
new (import("foo"))();
new (import("foo").bar)();
new (import("foo")`bar`)();

```
