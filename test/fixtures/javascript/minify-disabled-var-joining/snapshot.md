## tokenizes: tokens

```
var[9,12] name[13,14] ,[14,15] name[16,19] ,[19,20] name[21,24] ,[24,25] name[26,29] ;[29,30] name[39,40] =[41,42] ([43,44] name[44,47] ,[47,48] name[49,52] ,[52,53] name[54,57] )[57,58] ;[58,59] end=64
```

## parses: tree

```
Program[0,64] sourceType="module"
  body[0]: VariableDeclaration[9,30] kind="var"
    declarations[0]: VariableDeclarator[13,14]
      id: Identifier[13,14] name="x"
    declarations[1]: VariableDeclarator[16,19]
      id: Identifier[16,19] name="foo"
    declarations[2]: VariableDeclarator[21,24]
      id: Identifier[21,24] name="bar"
    declarations[3]: VariableDeclarator[26,29]
      id: Identifier[26,29] name="baz"
  body[1]: ExpressionStatement[39,59]
    expression: AssignmentExpression[39,58] operator="="
      left: Identifier[39,40] name="x"
      right: SequenceExpression[44,57]
        expressions[0]: Identifier[44,47] name="foo"
        expressions[1]: Identifier[49,52] name="bar"
        expressions[2]: Identifier[54,57] name="baz"
```

## prints {"mode":"beautify"}: code

```
var x, foo, bar, baz;
x = (foo, bar, baz);
```

## prints {"mode":"minify"}: code

```
var x,foo,bar,baz;x=(foo,bar,baz);
```

## prints {"compress":{"defaults":false,"side_effects":true},"mangle":false,"mode":"minify","sourceType":"script","module":false}: code

```
var x,foo,bar,baz;x=baz;
```

## prints {"compress":{"defaults":false,"side_effects":true,"join_vars":true},"mangle":false,"mode":"minify","sourceType":"script","module":false}: code

```
var x=baz,foo,bar,baz;
```

## prints {"compress":{"defaults":false,"side_effects":true,"join_vars":false},"mangle":false,"mode":"minify","sourceType":"script","module":false}: code

```
var x,foo,bar,baz;x=baz;
```

## prints {"mode":"copy"}: code

```

        var x, foo, bar, baz;
        x = (foo, bar, baz);
    
```

## prints {"mode":"minify","compress":{"defaults":false,"side_effects":true},"mangle":false}: code

```
var x,foo,bar,baz;x=baz;
```
