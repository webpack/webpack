## tokenizes: tokens

```
if[0,2] ([2,3] name[3,10] .[10,11] name[11,14] .[14,15] name[15,23] ==/!=/===/!==[23,26] string[26,38|27,37]="production" )[38,39] name[39,40] ([40,41] )[41,42] ;[42,43] name[43,44] ([44,45] name[45,48] .[48,49] name[49,54] ,[54,55] name[55,56] .[56,57] name[57,60] .[60,61] name[61,66] ,[66,67] delete[67,73] name[74,77] .[77,78] name[78,83] )[83,84] ;[84,85] end=85
```

## parses: tree

```
Program[0,85] sourceType="module"
  body[0]: IfStatement[0,43]
    test: BinaryExpression[3,38] operator="!=="
      left: MemberExpression[3,23]
        object: MemberExpression[3,14]
          object: Identifier[3,10] name="process"
          property: Identifier[11,14] name="env"
        property: Identifier[15,23] name="NODE_ENV"
      right: Literal[26,38] value="production" raw="\"production\""
    consequent: ExpressionStatement[39,43]
      expression: CallExpression[39,42]
        callee: Identifier[39,40] name="x"
  body[1]: ExpressionStatement[43,85]
    expression: CallExpression[43,84]
      callee: Identifier[43,44] name="g"
      arguments[0]: MemberExpression[45,54]
        object: Identifier[45,48] name="env"
        property: Identifier[49,54] name="DEBUG"
      arguments[1]: MemberExpression[55,66]
        object: MemberExpression[55,60]
          object: Identifier[55,56] name="a"
          property: Identifier[57,60] name="env"
        property: Identifier[61,66] name="DEBUG"
      arguments[2]: UnaryExpression[67,83] prefix operator="delete"
        argument: MemberExpression[74,83]
          object: Identifier[74,77] name="env"
          property: Identifier[78,83] name="DEBUG"
```

## prints {"mode":"beautify"}: code

```
if (process.env.NODE_ENV !== "production") x();
g(env.DEBUG, a.env.DEBUG, delete env.DEBUG);
```

## prints {"mode":"minify"}: code

```
if(process.env.NODE_ENV!=="production")x();g(env.DEBUG,a.env.DEBUG,delete env.DEBUG);
```

## prints {"mode":"minify","compress":{"global_defs":{"process.env.NODE_ENV":"production","env.DEBUG":0}},"mangle":false}: code

```
g(0,a.env.DEBUG,delete env.DEBUG);
```

## prints {"mode":"copy"}: code

```
if(process.env.NODE_ENV!=="production")x();g(env.DEBUG,a.env.DEBUG,delete env.DEBUG);
```
