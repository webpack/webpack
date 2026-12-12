## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] .[15,16] name[16,20] =[20,21] name[21,22] ;[22,23] name[23,24] =[24,25] [[25,26] num[26,27] ][27,28] +/-[28,29] string[29,31|30,30]="" end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: MemberExpression[0,20]
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Identifier[16,20] name="join"
      right: Identifier[21,22] name="f"
  body[1]: ExpressionStatement[23,31]
    expression: AssignmentExpression[23,31] operator="="
      left: Identifier[23,24] name="a"
      right: BinaryExpression[25,31] operator="+"
        left: ArrayExpression[25,28]
          elements: Literal[26,27] value=1 raw="1"
        right: Literal[29,31] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
Array.prototype.join = f;
a = [1] + "";
```

## prints {"mode":"minify"}: code

```
Array.prototype.join=f;a=[1]+"";
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
Array.prototype.join=f,a=[1]+"";
```

## prints {"mode":"copy"}: code

```
Array.prototype.join=f;a=[1]+""
```
