## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,8] ([8,9] string[9,17|10,16]="a',\"(" ,[17,18] name[19,20] )[20,21] ;[21,22] else[23,27] name[28,29] ([29,30] )[30,31] ;[31,32] if[33,35] ([36,37] name[37,38] )[38,39] name[40,41] ([41,42] `[42,43] template[43,44] `[44,45] ,[45,46] name[47,48] )[48,49] ;[49,50] else[51,55] name[56,57] ([57,58] )[58,59] ;[59,60] if[61,63] ([64,65] name[65,66] )[66,67] name[68,69] ([69,70] )[70,71] ;[71,72] else[73,77] name[78,79] ([79,80] )[80,81] end=82
```

## parses: tree

```
Program[0,82] sourceType="module"
  body[0]: IfStatement[0,32]
    test: Identifier[4,5] name="t"
    consequent: ExpressionStatement[7,22]
      expression: CallExpression[7,21]
        callee: Identifier[7,8] name="f"
        arguments[0]: Literal[9,17] value="a',\"(" raw="\"a',\\\"(\""
        arguments[1]: Identifier[19,20] name="c"
    alternate: ExpressionStatement[28,32]
      expression: CallExpression[28,31]
        callee: Identifier[28,29] name="d"
  body[1]: IfStatement[33,60]
    test: Identifier[37,38] name="t"
    consequent: ExpressionStatement[40,50]
      expression: CallExpression[40,49]
        callee: Identifier[40,41] name="f"
        arguments[0]: TemplateLiteral[42,45]
          quasis: TemplateElement[43,44] value={"raw":"x","cooked":"x"} tail
        arguments[1]: Identifier[47,48] name="c"
    alternate: ExpressionStatement[56,60]
      expression: CallExpression[56,59]
        callee: Identifier[56,57] name="d"
  body[2]: IfStatement[61,81]
    test: Identifier[65,66] name="t"
    consequent: ExpressionStatement[68,72]
      expression: CallExpression[68,71]
        callee: Identifier[68,69] name="f"
    alternate: ExpressionStatement[78,81]
      expression: CallExpression[78,81]
        callee: Identifier[78,79] name="d"
```

## prints {"mode":"beautify"}: code

```
if (t) f("a',\"(", c); else d();
if (t) f(`x`, c); else d();
if (t) f(); else d();
```

## prints {"mode":"minify"}: code

```
if(t)f("a',\"(",c);else d();if(t)f(`x`,c);else d();if(t)f();else d();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
t?f("a',\"(",c):d(),t?f(`x`,c):d(),t?f():d();
```

## prints {"mode":"copy"}: code

```
if (t) f("a',\"(", c); else d(); if (t) f(`x`, c); else d(); if (t) f(); else d()

```
