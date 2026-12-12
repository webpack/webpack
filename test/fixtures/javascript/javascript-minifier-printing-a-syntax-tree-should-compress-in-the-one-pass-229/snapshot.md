## tokenizes: tokens

```
name[0,1] =[1,2] function[2,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] string[16,19|17,18]="a" +/-[19,20] +/-[21,22] name[22,23] ;[23,24] string[24,27|25,26]="a" +/-[27,28] ++/--[29,31] name[31,32] ;[32,33] name[33,34] ++/--[34,36] +/-[36,37] string[37,40|38,39]="a" }[40,41] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,41]
    expression: AssignmentExpression[0,41] operator="="
      left: Identifier[0,1] name="v"
      right: FunctionExpression[2,41]
        params[0]: Identifier[11,12] name="a"
        params[1]: Identifier[13,14] name="b"
        body: BlockStatement[15,41]
          body[0]: ExpressionStatement[16,24]
            expression: BinaryExpression[16,23] operator="+"
              left: Literal[16,19] value="a" raw="\"a\""
              right: UnaryExpression[21,23] prefix operator="+"
                argument: Identifier[22,23] name="b"
          body[1]: ExpressionStatement[24,33]
            expression: BinaryExpression[24,32] operator="+"
              left: Literal[24,27] value="a" raw="\"a\""
              right: UpdateExpression[29,32] prefix operator="++"
                argument: Identifier[31,32] name="b"
          body[2]: ExpressionStatement[33,40]
            expression: BinaryExpression[33,40] operator="+"
              left: UpdateExpression[33,36] operator="++"
                argument: Identifier[33,34] name="b"
              right: Literal[37,40] value="a" raw="\"a\""
```

## prints {"mode":"beautify"}: code

```
v =
  function(a, b) {
    "a" + +b;
    "a" + ++b;
    b++ + "a";
  };
```

## prints {"mode":"minify"}: code

```
v=function(a,b){"a"+ +b;"a"+ ++b;b+++"a"};
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
v=function(a,b){+b,""+ ++b,b+++""};
```

## prints {"mode":"copy"}: code

```
v=function(a,b){"a"+ +b;"a"+ ++b;b+++"a"}
```
