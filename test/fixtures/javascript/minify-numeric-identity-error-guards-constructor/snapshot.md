## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] new[8,11] function[12,20] ([21,22] name[22,23] ,[23,24] name[25,26] ,[26,27] name[28,29] )[29,30] {[31,32] name[34,35] ++/--[35,37] ;[37,38] name[40,47] .[47,48] name[48,51] ([51,52] name[52,53] +/-[54,55] num[56,57] ,[57,58] name[59,60] *[61,62] num[63,64] ,[64,65] name[66,67] +/-[68,69] num[70,71] )[71,72] ;[72,73] }[74,75] ([75,76] num[76,77] ,[77,78] num[79,80] ,[80,81] num[82,83] )[83,84] ;[84,85] end=86
```

## parses: tree

```
Program[0,86] sourceType="module"
  body: VariableDeclaration[0,85] kind="var"
    declarations: VariableDeclarator[4,84]
      id: Identifier[4,5] name="A"
      init: NewExpression[8,84]
        callee: FunctionExpression[12,75]
          params[0]: Identifier[22,23] name="a"
          params[1]: Identifier[25,26] name="b"
          params[2]: Identifier[28,29] name="c"
          body: BlockStatement[31,75]
            body[0]: ExpressionStatement[34,38]
              expression: UpdateExpression[34,37] operator="++"
                argument: Identifier[34,35] name="b"
            body[1]: ExpressionStatement[40,73]
              expression: CallExpression[40,72]
                callee: MemberExpression[40,51]
                  object: Identifier[40,47] name="console"
                  property: Identifier[48,51] name="log"
                arguments[0]: BinaryExpression[52,57] operator="-"
                  left: Identifier[52,53] name="a"
                  right: Literal[56,57] value=1 raw="1"
                arguments[1]: BinaryExpression[59,64] operator="*"
                  left: Identifier[59,60] name="b"
                  right: Literal[63,64] value=1 raw="1"
                arguments[2]: BinaryExpression[66,71] operator="+"
                  left: Identifier[66,67] name="c"
                  right: Literal[70,71] value=2 raw="2"
        arguments[0]: Literal[76,77] value=1 raw="1"
        arguments[1]: Literal[79,80] value=2 raw="2"
        arguments[2]: Literal[82,83] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var A =
  new function (a, b, c) {
    b++;
    console.log(a - 1, b * 1, c + 2);
  }(1, 2, 3);
```

## prints {"mode":"minify"}: code

```
var A=new function(a,b,c){b++;console.log(a-1,b*1,c+2)}(1,2,3);
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":false,"compress":{"pure_conversions":false}}: code

```
var A=new function(a,b,c){b++,console.log(a-1,b*1,c+2)}(1,2,3);
```

## prints {"mode":"minify","sourceType":"script","module":false,"mangle":true,"compress":{"pure_conversions":false}}: code

```
var A=new function(c,n,o){n++,console.log(c-1,n*1,o+2)}(1,2,3);
```

## prints {"mode":"copy"}: code

```
var A = new function (a, b, c) {
	b++;
	console.log(a - 1, b * 1, c + 2);
}(1, 2, 3);

```
