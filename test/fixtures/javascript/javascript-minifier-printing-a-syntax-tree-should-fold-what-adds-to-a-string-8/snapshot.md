## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,21] =[21,22] name[22,23] ;[23,24] name[24,25] =[25,26] [[26,27] num[27,28] ][28,29] +/-[29,30] string[30,32|31,31]="" end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body[0]: ExpressionStatement[0,24]
    expression: AssignmentExpression[0,23] operator="="
      left: MemberExpression[0,21]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="String"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,21] name="trim"
      right: Identifier[22,23] name="f"
  body[1]: ExpressionStatement[24,32]
    expression: AssignmentExpression[24,32] operator="="
      left: Identifier[24,25] name="a"
      right: BinaryExpression[26,32] operator="+"
        left: ArrayExpression[26,29]
          elements: Literal[27,28] value=1 raw="1"
        right: Literal[30,32] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
String.prototype.trim = f;
a = [1] + "";
```

## prints {"mode":"minify"}: code

```
String.prototype.trim=f;a=[1]+"";
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"some"}}: code

```
String.prototype.trim=f,a="1";
```

## prints {"mode":"copy"}: code

```
String.prototype.trim=f;a=[1]+""
```
