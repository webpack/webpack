## tokenizes: tokens

```
name[0,1] =[1,2] void[2,6] num[7,8] ??[8,10] ([10,11] ([11,12] )[12,13] =>[13,15] comment[15,23|17,21|15,17]/* num[23,24] )[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,25] operator="="
      left: Identifier[0,1] name="x"
      right: LogicalExpression[2,25] operator="??"
        left: UnaryExpression[2,8] prefix operator="void"
          argument: Literal[7,8] value=0 raw="0"
        right: ArrowFunctionExpression[11,24] expression
          body: Literal[23,24] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
x = void 0 ?? (() => 1);
```

## prints {"mode":"minify"}: code

```
x=void 0??(()=>1);
```

## prints {"mode":"copy"}: code

```
x=void 0??(()=>/*! c */1)
```

## prints {"mode":"minify","compress":{"keepFnames":true,"keepClassnames":true},"mangle":false,"module":true}: code

```
x=void 0??(()=>/*! c */1);
```
