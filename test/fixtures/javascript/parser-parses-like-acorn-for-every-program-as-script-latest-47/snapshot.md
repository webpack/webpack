## tokenizes: tokens

```
name[0,1] =[2,3] string[4,31|5,30]="a\nbAAA\u0000c" ;[31,32] name[33,34] =[35,36] string[37,43|38,42]="'\"" ;[43,44] name[45,46] =[47,48] string[49,54|50,53]="\u00008" ;[54,55] end=55
```

## parses: tree

```
Program[0,55] sourceType="script"
  body[0]: ExpressionStatement[0,32]
    expression: AssignmentExpression[0,31] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,31] value="a\nbAAA\u0000c" raw="'a\\nb\\x41\\u0041\\u{41}\\0\\\nc'"
  body[1]: ExpressionStatement[33,44]
    expression: AssignmentExpression[33,43] operator="="
      left: Identifier[33,34] name="x"
      right: Literal[37,43] value="'\"" raw="\"\\'\\\"\""
  body[2]: ExpressionStatement[45,55]
    expression: AssignmentExpression[45,54] operator="="
      left: Identifier[45,46] name="x"
      right: Literal[49,54] value="\u00008" raw="'\\08'"
```

## prints {"mode":"beautify"}: code

```
throws: Octal literal in strict mode (2:21)
```
