## tokenizes: tokens

```
comment[0,79|2,79|0,2]// if[80,82] ([83,84] name[84,85] )[85,86] name[87,88] ([88,89] )[89,90] ;[90,91] else[92,96] if[97,99] ([100,101] name[101,102] )[102,103] ([104,105] {[105,106] name[107,108] :[108,109] name[110,111] ([111,112] )[112,113] }[114,115] )[115,116] ;[116,117] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body: IfStatement[80,117]
    test: Identifier[84,85] name="a"
    consequent: ExpressionStatement[87,91]
      expression: CallExpression[87,90]
        callee: Identifier[87,88] name="f"
    alternate: IfStatement[97,117]
      test: Identifier[101,102] name="b"
      consequent: ExpressionStatement[104,117]
        expression: ObjectExpression[105,115]
          properties: Property[107,113] kind="init"
            key: Identifier[107,108] name="p"
            value: CallExpression[110,113]
              callee: Identifier[110,111] name="g"
```

## prints {"mode":"beautify"}: code

```
if (a) f(); else if (b) ({ p: g() });
```

## prints {"mode":"minify"}: code

```
if(a)f();else if(b)({p:g()});
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
a?f():b&&{p:g()};
```

## prints {"mode":"copy"}: code

```
// A branch printing as `t&&e` keeps the braces of an object literal it prints.
if (a) f();
else if (b) ({ p: g() });

```
