## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] name[3,7] .[7,8] name[8,11] ([11,12] +/-[12,13] num[13,14] )[14,15] ,[15,16] name[16,24] ([24,25] string[25,28|26,27]="1" )[28,29] ][29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: AssignmentExpression[0,30] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,30]
        elements[0]: CallExpression[3,15]
          callee: MemberExpression[3,11]
            object: Identifier[3,7] name="Math"
            property: Identifier[8,11] name="abs"
          arguments: UnaryExpression[12,14] prefix operator="-"
            argument: Literal[13,14] value=1 raw="1"
        elements[1]: CallExpression[16,29]
          callee: Identifier[16,24] name="parseInt"
          arguments: Literal[25,28] value="1" raw="\"1\""
```

## prints {"mode":"beautify"}: code

```
x = [Math.abs(-1), parseInt("1")];
```

## prints {"mode":"minify"}: code

```
x=[Math.abs(-1),parseInt("1")];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"keep_fnames":true}: code

```
x=[1,1];
```

## prints {"mode":"copy"}: code

```
x=[Math.abs(-1),parseInt("1")]
```
