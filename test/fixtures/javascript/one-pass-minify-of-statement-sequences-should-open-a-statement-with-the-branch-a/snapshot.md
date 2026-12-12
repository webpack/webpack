## tokenizes: tokens

```
if[0,2] ([2,3] {[3,4] }[4,5] ?[5,6] name[6,7] .[7,8] name[8,9] ([9,10] )[10,11] :[11,12] name[12,13] )[13,14] {[14,15] }[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: IfStatement[0,16]
    test: ConditionalExpression[3,13]
      test: ObjectExpression[3,5]
      consequent: CallExpression[6,11]
        callee: MemberExpression[6,9]
          object: Identifier[6,7] name="x"
          property: Identifier[8,9] name="r"
      alternate: Identifier[12,13] name="y"
    consequent: BlockStatement[14,16]
```

## prints {"mode":"beautify"}: code

```
if ({} ? x.r() : y) {}
```

## prints {"mode":"minify"}: code

```
if({}?x.r():y){}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x.r();
```

## prints {"mode":"copy"}: code

```
if({}?x.r():y){}
```
