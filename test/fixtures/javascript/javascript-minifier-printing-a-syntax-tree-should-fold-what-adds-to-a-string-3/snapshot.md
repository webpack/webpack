## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,23] =[23,24] ([24,25] )[25,26] =>[26,28] num[28,29] ;[29,30] name[30,31] =[31,32] [[32,33] num[33,34] ][34,35] +/-[35,36] string[36,38|37,37]="" end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: AssignmentExpression[0,29] operator="="
      left: MemberExpression[0,23]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,23] name="valueOf"
      right: ArrowFunctionExpression[24,29] expression
        body: Literal[28,29] value=7 raw="7"
  body[1]: ExpressionStatement[30,38]
    expression: AssignmentExpression[30,38] operator="="
      left: Identifier[30,31] name="a"
      right: BinaryExpression[32,38] operator="+"
        left: ArrayExpression[32,35]
          elements: Literal[33,34] value=1 raw="1"
        right: Literal[36,38] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
Array.prototype.valueOf = () => 7;
a = [1] + "";
```

## prints {"mode":"minify"}: code

```
Array.prototype.valueOf=()=>7;a=[1]+"";
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
Array.prototype.valueOf=()=>7,a=[1]+"";
```

## prints {"mode":"copy"}: code

```
Array.prototype.valueOf=()=>7;a=[1]+""
```
