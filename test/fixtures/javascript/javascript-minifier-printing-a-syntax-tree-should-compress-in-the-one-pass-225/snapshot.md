## tokenizes: tokens

```
name[0,6] .[6,7] name[7,16] .[16,17] name[17,23] =[23,24] name[24,25] ;[25,26] name[26,27] =[27,28] string[28,31|29,30]="a" .[31,32] name[32,38] ([38,39] name[39,40] )[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body[0]: ExpressionStatement[0,26]
    expression: AssignmentExpression[0,25] operator="="
      left: MemberExpression[0,23]
        object: MemberExpression[0,16]
          object: Identifier[0,6] name="String"
          property: Identifier[7,16] name="prototype"
        property: Identifier[17,23] name="concat"
      right: Identifier[24,25] name="f"
  body[1]: ExpressionStatement[26,41]
    expression: AssignmentExpression[26,41] operator="="
      left: Identifier[26,27] name="x"
      right: CallExpression[28,41]
        callee: MemberExpression[28,38]
          object: Literal[28,31] value="a" raw="\"a\""
          property: Identifier[32,38] name="concat"
        arguments: Identifier[39,40] name="b"
```

## prints {"mode":"beautify"}: code

```
String.prototype.concat = f;
x = "a".concat(b);
```

## prints {"mode":"minify"}: code

```
String.prototype.concat=f;x="a".concat(b);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
String.prototype.concat=f,x="a".concat(b);
```

## prints {"mode":"copy"}: code

```
String.prototype.concat=f;x="a".concat(b)
```
