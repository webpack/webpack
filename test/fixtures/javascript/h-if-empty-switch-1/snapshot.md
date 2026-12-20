## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] switch[7,13] ([14,15] typeof[15,21] name[22,23] )[23,24] {[25,26] }[26,27] comment[28,62|30,62|28,30]// if[63,65] ([66,67] name[67,68] )[68,69] switch[70,76] ([77,78] typeof[78,84] name[85,86] )[86,87] {[88,89] }[89,90] else[91,95] name[96,97] ([97,98] )[98,99] ;[99,100] end=101
```

## parses: tree

```
Program[0,101] sourceType="module"
  body[0]: IfStatement[0,27]
    test: Identifier[4,5] name="a"
    consequent: SwitchStatement[7,27]
      discriminant: UnaryExpression[15,23] prefix operator="typeof"
        argument: Identifier[22,23] name="b"
  body[1]: IfStatement[63,100]
    test: Identifier[67,68] name="c"
    consequent: SwitchStatement[70,90]
      discriminant: UnaryExpression[78,86] prefix operator="typeof"
        argument: Identifier[85,86] name="d"
    alternate: ExpressionStatement[96,100]
      expression: CallExpression[96,99]
        callee: Identifier[96,97] name="e"
```

## prints {"mode":"beautify"}: code

```
if (a) switch (typeof b) {}
if (c) switch (typeof d) {} else e();
```

## prints {"mode":"minify"}: code

```
if(a)switch(typeof b){}if(c)switch(typeof d){}else e();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
a,c||e();
```

## prints {"mode":"copy"}: code

```
if (a) switch (typeof b) {}
// An `else` keeps the `if` whole.
if (c) switch (typeof d) {} else e();

```
