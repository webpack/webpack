## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,24] =[24,25] ([25,26] )[26,27] =>[27,29] num[29,30] ;[30,31] name[31,32] =[32,33] [[33,34] num[34,35] ][35,36] +/-[36,37] string[37,39|38,38]="" end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,31]
    expression: AssignmentExpression[0,30] operator="="
      left: MemberExpression[0,24]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="Object"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,24] name="valueOf"
      right: ArrowFunctionExpression[25,30] expression
        body: Literal[29,30] value=7 raw="7"
  body[1]: ExpressionStatement[31,39]
    expression: AssignmentExpression[31,39] operator="="
      left: Identifier[31,32] name="a"
      right: BinaryExpression[33,39] operator="+"
        left: ArrayExpression[33,36]
          elements: Literal[34,35] value=1 raw="1"
        right: Literal[37,39] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
Object.prototype.valueOf = () => 7;
a = [1] + "";
```

## prints {"mode":"minify"}: code

```
Object.prototype.valueOf=()=>7;a=[1]+"";
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
Object.prototype.valueOf=()=>7,a=[1]+"";
```

## prints {"mode":"copy"}: code

```
Object.prototype.valueOf=()=>7;a=[1]+""
```
