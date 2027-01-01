## tokenizes: tokens

```
!/~[0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] num[18,19] ;[19,20] name[20,21] =[21,22] name[22,23] +/-[23,24] num[24,25] ;[25,26] name[26,27] =[27,28] name[28,29] <</>>/>>>[29,31] num[31,32] ;[32,33] name[33,34] =[34,35] name[35,36] +/-[36,37] ([37,38] num[38,39] +/-[39,40] num[40,41] )[41,42] ;[42,43] name[43,50] .[50,51] name[51,54] ([54,55] name[55,56] )[56,57] ;[57,58] ([58,59] function[59,67] ([67,68] name[68,69] ,[69,70] name[70,71] )[71,72] {[72,73] name[73,80] .[80,81] name[81,84] ([84,85] name[85,86] ,[86,87] name[87,88] .[88,89] name[89,95] )[95,96] }[96,97] )[97,98] ([98,99] [[99,100] num[100,101] ,[101,102] num[102,103] ][103,104] ,[104,105] [[105,106] num[106,107] ][107,108] )[108,109] }[109,110] ([110,111] )[111,112] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body: ExpressionStatement[0,112]
    expression: UnaryExpression[0,112] prefix operator="!"
      argument: CallExpression[1,112]
        callee: FunctionExpression[1,110]
          body: BlockStatement[11,110]
            body[0]: VariableDeclaration[12,20] kind="var"
              declarations: VariableDeclarator[16,19]
                id: Identifier[16,17] name="x"
                init: Literal[18,19] value=1 raw="1"
            body[1]: ExpressionStatement[20,26]
              expression: AssignmentExpression[20,25] operator="="
                left: Identifier[20,21] name="x"
                right: BinaryExpression[22,25] operator="+"
                  left: Identifier[22,23] name="x"
                  right: Literal[24,25] value=2 raw="2"
            body[2]: ExpressionStatement[26,33]
              expression: AssignmentExpression[26,32] operator="="
                left: Identifier[26,27] name="x"
                right: BinaryExpression[28,32] operator="<<"
                  left: Identifier[28,29] name="x"
                  right: Literal[31,32] value=1 raw="1"
            body[3]: ExpressionStatement[33,43]
              expression: AssignmentExpression[33,42] operator="="
                left: Identifier[33,34] name="x"
                right: BinaryExpression[35,42] operator="-"
                  left: Identifier[35,36] name="x"
                  right: BinaryExpression[38,41] operator="-"
                    left: Literal[38,39] value=1 raw="1"
                    right: Literal[40,41] value=3 raw="3"
            body[4]: ExpressionStatement[43,58]
              expression: CallExpression[43,57]
                callee: MemberExpression[43,54]
                  object: Identifier[43,50] name="console"
                  property: Identifier[51,54] name="log"
                arguments: Identifier[55,56] name="x"
            body[5]: ExpressionStatement[58,109]
              expression: CallExpression[58,109]
                callee: FunctionExpression[59,97]
                  params[0]: Identifier[68,69] name="o"
                  params[1]: Identifier[70,71] name="p"
                  body: BlockStatement[72,97]
                    body: ExpressionStatement[73,96]
                      expression: CallExpression[73,96]
                        callee: MemberExpression[73,84]
                          object: Identifier[73,80] name="console"
                          property: Identifier[81,84] name="log"
                        arguments[0]: Identifier[85,86] name="p"
                        arguments[1]: MemberExpression[87,95]
                          object: Identifier[87,88] name="o"
                          property: Identifier[89,95] name="length"
                arguments[0]: ArrayExpression[99,104]
                  elements[0]: Literal[100,101] value=1 raw="1"
                  elements[1]: Literal[102,103] value=2 raw="2"
                arguments[1]: ArrayExpression[105,108]
                  elements: Literal[106,107] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
!function () {
  var x = 1;
  x = x + 2;
  x = x << 1;
  x = x - (1 - 3);
  console.log(x);
  (
    function (o, p) {
      console.log(p, o.length);
    }
  )([1, 2], [3]);
}();
```

## prints {"mode":"minify"}: code

```
!function(){var x=1;x=x+2;x=x<<1;x=x-(1-3);console.log(x);(function(o,p){console.log(p,o.length)})([1,2],[3])}();
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
!function(){var o=1;o+=2,o<<=1,console.log(o-=-2),console.log([3],2)}();
```

## prints {"mode":"copy"}: code

```
!function(){var x=1;x=x+2;x=x<<1;x=x-(1-3);console.log(x);(function(o,p){console.log(p,o.length)})([1,2],[3])}()
```
