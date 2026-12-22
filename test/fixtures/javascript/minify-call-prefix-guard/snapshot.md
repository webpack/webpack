## tokenizes: tokens

```
name[9,16] .[16,17] name[17,20] ([20,21] typeof[21,27] name[28,29] ,[29,30] typeof[31,37] name[38,39] ,[39,40] num[41,42] )[42,43] ;[43,44] if[53,55] ([56,57] name[57,64] .[64,65] name[65,68] ([68,69] typeof[69,75] name[76,77] ,[77,78] typeof[79,85] name[86,87] ,[87,88] num[89,90] )[90,91] )[91,92] name[105,112] .[112,113] name[113,116] ([116,117] typeof[117,123] name[124,125] ,[125,126] typeof[127,133] name[134,135] ,[135,136] num[137,138] )[138,139] ;[139,140] else[149,153] {[154,155] name[168,175] .[175,176] name[176,179] ([179,180] typeof[180,186] name[187,188] ,[188,189] typeof[190,196] name[197,198] ,[198,199] num[200,201] )[201,202] ;[202,203] function[216,224] name[225,226] ([226,227] )[227,228] {[229,230] }[230,231] name[244,251] .[251,252] name[252,255] ([255,256] typeof[256,262] name[263,264] ,[264,265] typeof[266,272] name[273,274] ,[274,275] num[276,277] )[277,278] ;[278,279] }[288,289] function[298,306] name[307,308] ([308,309] )[309,310] {[311,312] }[312,313] name[322,329] .[329,330] name[330,333] ([333,334] typeof[334,340] name[341,342] ,[342,343] typeof[344,350] name[351,352] ,[352,353] num[354,355] )[355,356] ;[356,357] end=362
```

## parses: tree

```
Program[0,362] sourceType="module"
  body[0]: ExpressionStatement[9,44]
    expression: CallExpression[9,43]
      callee: MemberExpression[9,20]
        object: Identifier[9,16] name="console"
        property: Identifier[17,20] name="log"
      arguments[0]: UnaryExpression[21,29] prefix operator="typeof"
        argument: Identifier[28,29] name="f"
      arguments[1]: UnaryExpression[31,39] prefix operator="typeof"
        argument: Identifier[38,39] name="g"
      arguments[2]: Literal[41,42] value=1 raw="1"
  body[1]: IfStatement[53,289]
    test: CallExpression[57,91]
      callee: MemberExpression[57,68]
        object: Identifier[57,64] name="console"
        property: Identifier[65,68] name="log"
      arguments[0]: UnaryExpression[69,77] prefix operator="typeof"
        argument: Identifier[76,77] name="f"
      arguments[1]: UnaryExpression[79,87] prefix operator="typeof"
        argument: Identifier[86,87] name="g"
      arguments[2]: Literal[89,90] value=2 raw="2"
    consequent: ExpressionStatement[105,140]
      expression: CallExpression[105,139]
        callee: MemberExpression[105,116]
          object: Identifier[105,112] name="console"
          property: Identifier[113,116] name="log"
        arguments[0]: UnaryExpression[117,125] prefix operator="typeof"
          argument: Identifier[124,125] name="f"
        arguments[1]: UnaryExpression[127,135] prefix operator="typeof"
          argument: Identifier[134,135] name="g"
        arguments[2]: Literal[137,138] value=3 raw="3"
    alternate: BlockStatement[154,289]
      body[0]: ExpressionStatement[168,203]
        expression: CallExpression[168,202]
          callee: MemberExpression[168,179]
            object: Identifier[168,175] name="console"
            property: Identifier[176,179] name="log"
          arguments[0]: UnaryExpression[180,188] prefix operator="typeof"
            argument: Identifier[187,188] name="f"
          arguments[1]: UnaryExpression[190,198] prefix operator="typeof"
            argument: Identifier[197,198] name="g"
          arguments[2]: Literal[200,201] value=4 raw="4"
      body[1]: FunctionDeclaration[216,231]
        id: Identifier[225,226] name="f"
        body: BlockStatement[229,231]
      body[2]: ExpressionStatement[244,279]
        expression: CallExpression[244,278]
          callee: MemberExpression[244,255]
            object: Identifier[244,251] name="console"
            property: Identifier[252,255] name="log"
          arguments[0]: UnaryExpression[256,264] prefix operator="typeof"
            argument: Identifier[263,264] name="f"
          arguments[1]: UnaryExpression[266,274] prefix operator="typeof"
            argument: Identifier[273,274] name="g"
          arguments[2]: Literal[276,277] value=5 raw="5"
  body[2]: FunctionDeclaration[298,313]
    id: Identifier[307,308] name="g"
    body: BlockStatement[311,313]
  body[3]: ExpressionStatement[322,357]
    expression: CallExpression[322,356]
      callee: MemberExpression[322,333]
        object: Identifier[322,329] name="console"
        property: Identifier[330,333] name="log"
      arguments[0]: UnaryExpression[334,342] prefix operator="typeof"
        argument: Identifier[341,342] name="f"
      arguments[1]: UnaryExpression[344,352] prefix operator="typeof"
        argument: Identifier[351,352] name="g"
      arguments[2]: Literal[354,355] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
console.log(typeof f, typeof g, 1);
if (console.log(typeof f, typeof g, 2)) console.log(
  typeof f,
  typeof g,
  3
); else {
  console.log(typeof f, typeof g, 4);
  function f() {}
  console.log(typeof f, typeof g, 5);
}
function g() {}
console.log(typeof f, typeof g, 6);
```

## prints {"mode":"minify"}: code

```
console.log(typeof f,typeof g,1);if(console.log(typeof f,typeof g,2))console.log(typeof f,typeof g,3);else{console.log(typeof f,typeof g,4);function f(){}console.log(typeof f,typeof g,5)}function g(){}console.log(typeof f,typeof g,6);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
if(console.log(typeof f,typeof g,1),console.log(typeof f,typeof g,2))console.log(typeof f,typeof g,3);else{console.log(typeof f,typeof g,4);function f(){}console.log(typeof f,typeof g,5)}function g(){}console.log(typeof f,typeof g,6);
```

## prints {"mode":"copy"}: code

```

        console.log(typeof f, typeof g, 1);
        if (console.log(typeof f, typeof g, 2))
            console.log(typeof f, typeof g, 3);
        else {
            console.log(typeof f, typeof g, 4);
            function f() {}
            console.log(typeof f, typeof g, 5);
        }
        function g() {}
        console.log(typeof f, typeof g, 6);
    
```
