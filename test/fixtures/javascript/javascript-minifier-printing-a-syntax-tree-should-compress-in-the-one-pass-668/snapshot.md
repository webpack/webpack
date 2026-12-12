## tokenizes: tokens

```
name[0,6] [[6,7] name[7,8] ][8,9] =[9,10] name[10,11] ;[11,12] name[12,13] =[13,14] [[14,15] name[15,23] ([23,24] string[24,27|25,26]="1" )[27,28] ,[28,29] name[29,33] .[33,34] name[34,37] ([37,38] +/-[38,39] num[39,40] )[40,41] ][41,42] end=42
```

## parses: tree

```
Program[0,42] sourceType="module"
  body[0]: ExpressionStatement[0,12]
    expression: AssignmentExpression[0,11] operator="="
      left: MemberExpression[0,9] computed
        object: Identifier[0,6] name="window"
        property: Identifier[7,8] name="k"
      right: Identifier[10,11] name="f"
  body[1]: ExpressionStatement[12,42]
    expression: AssignmentExpression[12,42] operator="="
      left: Identifier[12,13] name="x"
      right: ArrayExpression[14,42]
        elements[0]: CallExpression[15,28]
          callee: Identifier[15,23] name="parseInt"
          arguments: Literal[24,27] value="1" raw="\"1\""
        elements[1]: CallExpression[29,41]
          callee: MemberExpression[29,37]
            object: Identifier[29,33] name="Math"
            property: Identifier[34,37] name="abs"
          arguments: UnaryExpression[38,40] prefix operator="-"
            argument: Literal[39,40] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
window[k] = f;
x = [parseInt("1"), Math.abs(-1)];
```

## prints {"mode":"minify"}: code

```
window[k]=f;x=[parseInt("1"),Math.abs(-1)];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
window[k]=f,x=[parseInt("1"),Math.abs(-1)];
```

## prints {"mode":"copy"}: code

```
window[k]=f;x=[parseInt("1"),Math.abs(-1)]
```
