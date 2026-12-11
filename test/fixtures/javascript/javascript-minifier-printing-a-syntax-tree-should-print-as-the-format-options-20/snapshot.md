## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] string[5,9|6,8]="\u000b" ,[9,10] string[11,15|12,14]="a'" ,[15,16] string[17,21|18,20]="b\"" ,[21,22] string[23,30|24,29]="'\"\"" ][30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ExpressionStatement[0,31]
    expression: AssignmentExpression[0,31] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[4,31]
        elements[0]: Literal[5,9] value="\u000b" raw="'\\v'"
        elements[1]: Literal[11,15] value="a'" raw="\"a'\""
        elements[2]: Literal[17,21] value="b\"" raw="'b\"'"
        elements[3]: Literal[23,30] value="'\"\"" raw="\"'\\\"\\\"\""
```

## prints {"mode":"beautify"}: code

```
x = ["\v", "a'", 'b"', '\'""'];
```

## prints {"mode":"minify"}: code

```
x=["\v","a'",'b"','\'""'];
```

## prints {"mode":"minify","format":{"ie8":true,"quote_style":1}}: code

```
x=['\x0B','a\'','b"','\'""'];
```

## prints {"mode":"copy"}: code

```
x = ['\v', "a'", 'b"', "'\"\""]
```
