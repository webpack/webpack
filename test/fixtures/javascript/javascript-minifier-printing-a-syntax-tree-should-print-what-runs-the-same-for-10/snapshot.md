## tokenizes: tokens

```
!/~[0,1] function[1,9] ([9,10] )[10,11] {[11,12] var[12,15] name[16,17] =[17,18] function[18,26] ([26,27] name[27,28] )[28,29] {[29,30] return[30,36] name[37,40] ([40,41] name[41,42] )[42,43] ?[43,44] num[44,45] :[45,46] num[46,47] }[47,48] ;[48,49] function[49,57] name[58,61] ([61,62] name[62,63] )[63,64] {[64,65] return[65,71] name[72,73] </>/<=/>=[73,74] num[74,75] }[75,76] function[76,84] name[85,88] ([88,89] name[89,90] )[90,91] {[91,92] return[92,98] name[99,100] &&[100,102] name[102,105] ([105,106] name[106,107] )[107,108] }[108,109] name[109,116] .[116,117] name[117,120] ([120,121] name[121,122] ([122,123] num[123,124] )[124,125] ,[125,126] name[126,127] ([127,128] num[128,129] )[129,130] )[130,131] }[131,132] ([132,133] )[133,134] end=134
```

## parses: tree

```
Program[0,134] sourceType="module"
  body: ExpressionStatement[0,134]
    expression: UnaryExpression[0,134] prefix operator="!"
      argument: CallExpression[1,134]
        callee: FunctionExpression[1,132]
          body: BlockStatement[11,132]
            body[0]: VariableDeclaration[12,49] kind="var"
              declarations: VariableDeclarator[16,48]
                id: Identifier[16,17] name="p"
                init: FunctionExpression[18,48]
                  params: Identifier[27,28] name="o"
                  body: BlockStatement[29,48]
                    body: ReturnStatement[30,47]
                      argument: ConditionalExpression[37,47]
                        test: CallExpression[37,43]
                          callee: Identifier[37,40] name="isS"
                          arguments: Identifier[41,42] name="o"
                        consequent: Literal[44,45] value=1 raw="1"
                        alternate: Literal[46,47] value=2 raw="2"
            body[1]: FunctionDeclaration[49,76]
              id: Identifier[58,61] name="isO"
              params: Identifier[62,63] name="v"
              body: BlockStatement[64,76]
                body: ReturnStatement[65,75]
                  argument: BinaryExpression[72,75] operator=">"
                    left: Identifier[72,73] name="v"
                    right: Literal[74,75] value=1 raw="1"
            body[2]: FunctionDeclaration[76,109]
              id: Identifier[85,88] name="isS"
              params: Identifier[89,90] name="v"
              body: BlockStatement[91,109]
                body: ReturnStatement[92,108]
                  argument: LogicalExpression[99,108] operator="&&"
                    left: Identifier[99,100] name="v"
                    right: CallExpression[102,108]
                      callee: Identifier[102,105] name="isO"
                      arguments: Identifier[106,107] name="v"
            body[3]: ExpressionStatement[109,131]
              expression: CallExpression[109,131]
                callee: MemberExpression[109,120]
                  object: Identifier[109,116] name="console"
                  property: Identifier[117,120] name="log"
                arguments[0]: CallExpression[121,125]
                  callee: Identifier[121,122] name="p"
                  arguments: Literal[123,124] value=0 raw="0"
                arguments[1]: CallExpression[126,130]
                  callee: Identifier[126,127] name="p"
                  arguments: Literal[128,129] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
!function() {
  var p =
    function(o) {
      return isS(o) ? 1 : 2;
    };
  function isO(v) {
    return v > 1;
  }
  function isS(v) {
    return v && isO(v);
  }
  console.log(p(0), p(3));
}();
```

## prints {"mode":"minify"}: code

```
!function(){var p=function(o){return isS(o)?1:2};function isO(v){return v>1}function isS(v){return v&&isO(v)}console.log(p(0),p(3))}();
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
!function(){var n=function(n){return n&&n>1?1:2};console.log(n(0),n(3))}();
```

## prints {"mode":"copy"}: code

```
!function(){var p=function(o){return isS(o)?1:2};function isO(v){return v>1}function isS(v){return v&&isO(v)}console.log(p(0),p(3))}()
```
