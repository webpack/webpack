## tokenizes: tokens

```
!/~[0,1] function[1,9] ([9,10] )[10,11] {[11,12] function[12,20] name[21,22] ([22,23] name[23,24] ,[24,25] name[25,26] )[26,27] {[27,28] return[28,34] name[35,36] }[36,37] name[37,44] .[44,45] name[45,48] ([48,49] name[49,50] ([50,51] num[51,52] ,[52,53] num[53,54] )[54,55] ,[55,56] name[56,57] ([57,58] num[58,59] )[59,60] ,[60,61] name[61,62] ([62,63] num[63,64] ,[64,65] num[65,66] ,[66,67] num[67,68] )[68,69] )[69,70] }[70,71] ([71,72] )[72,73] ;[73,74] ([74,75] function[75,83] ([83,84] name[84,85] )[85,86] {[86,87] name[87,88] .[88,89] name[89,90] ++/--[90,92] ;[92,93] name[93,100] .[100,101] name[101,104] ([104,105] name[105,106] .[106,107] name[107,108] ,[108,109] name[109,115] .[115,116] name[116,120] ([120,121] name[121,122] )[122,123] )[123,124] }[124,125] )[125,126] ([126,127] {[127,128] name[128,129] :[129,130] num[130,131] ,[131,132] name[132,133] :[133,134] [[134,135] num[135,136] ][136,137] }[137,138] )[138,139] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body[0]: ExpressionStatement[0,74]
    expression: UnaryExpression[0,73] prefix operator="!"
      argument: CallExpression[1,73]
        callee: FunctionExpression[1,71]
          body: BlockStatement[11,71]
            body[0]: FunctionDeclaration[12,37]
              id: Identifier[21,22] name="g"
              params[0]: Identifier[23,24] name="a"
              params[1]: Identifier[25,26] name="b"
              body: BlockStatement[27,37]
                body: ReturnStatement[28,36]
                  argument: Identifier[35,36] name="a"
            body[1]: ExpressionStatement[37,70]
              expression: CallExpression[37,70]
                callee: MemberExpression[37,48]
                  object: Identifier[37,44] name="console"
                  property: Identifier[45,48] name="log"
                arguments[0]: CallExpression[49,55]
                  callee: Identifier[49,50] name="g"
                  arguments[0]: Literal[51,52] value=1 raw="1"
                  arguments[1]: Literal[53,54] value=2 raw="2"
                arguments[1]: CallExpression[56,60]
                  callee: Identifier[56,57] name="g"
                  arguments: Literal[58,59] value=3 raw="3"
                arguments[2]: CallExpression[61,69]
                  callee: Identifier[61,62] name="g"
                  arguments[0]: Literal[63,64] value=4 raw="4"
                  arguments[1]: Literal[65,66] value=5 raw="5"
                  arguments[2]: Literal[67,68] value=6 raw="6"
  body[1]: ExpressionStatement[74,139]
    expression: CallExpression[74,139]
      callee: FunctionExpression[75,125]
        params: Identifier[84,85] name="o"
        body: BlockStatement[86,125]
          body[0]: ExpressionStatement[87,93]
            expression: UpdateExpression[87,92] operator="++"
              argument: MemberExpression[87,90]
                object: Identifier[87,88] name="o"
                property: Identifier[89,90] name="a"
          body[1]: ExpressionStatement[93,124]
            expression: CallExpression[93,124]
              callee: MemberExpression[93,104]
                object: Identifier[93,100] name="console"
                property: Identifier[101,104] name="log"
              arguments[0]: MemberExpression[105,108]
                object: Identifier[105,106] name="o"
                property: Identifier[107,108] name="a"
              arguments[1]: CallExpression[109,123]
                callee: MemberExpression[109,120]
                  object: Identifier[109,115] name="Object"
                  property: Identifier[116,120] name="keys"
                arguments: Identifier[121,122] name="o"
      arguments: ObjectExpression[127,138]
        properties[0]: Property[128,131] kind="init"
          key: Identifier[128,129] name="a"
          value: Literal[130,131] value=1 raw="1"
        properties[1]: Property[132,137] kind="init"
          key: Identifier[132,133] name="b"
          value: ArrayExpression[134,137]
            elements: Literal[135,136] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
!function () {
  function g(a, b) {
    return a;
  }
  console.log(g(1, 2), g(3), g(4, 5, 6));
}();
(
  function (o) {
    o.a++;
    console.log(o.a, Object.keys(o));
  }
)({ a: 1, b: [2] });
```

## prints {"mode":"minify"}: code

```
!function(){function g(a,b){return a}console.log(g(1,2),g(3),g(4,5,6))}();(function(o){o.a++;console.log(o.a,Object.keys(o))})({a:1,b:[2]});
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
console.log(1,3,4),function(o){o.a++,console.log(o.a,Object.keys(o))}({a:1,b:[2]});
```

## prints {"mode":"copy"}: code

```
!function(){function g(a,b){return a}console.log(g(1,2),g(3),g(4,5,6))}();(function(o){o.a++;console.log(o.a,Object.keys(o))})({a:1,b:[2]})
```
