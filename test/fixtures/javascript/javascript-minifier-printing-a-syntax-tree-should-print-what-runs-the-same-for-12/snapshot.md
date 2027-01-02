## tokenizes: tokens

```
!/~[0,1] function[1,9] ([9,10] )[10,11] {[11,12] function[12,20] *[20,21] name[21,22] ([22,23] name[23,24] =[24,25] name[25,34] [[34,35] num[35,36] ][36,37] ,[37,38] name[38,39] =[39,40] name[40,49] [[49,50] num[50,51] ][51,52] ,[52,53] name[53,54] )[54,55] {[55,56] name[56,61] [[61,62] name[62,63] ,[63,64] name[64,65] ,[65,66] name[66,67] ][67,68] }[68,69] name[69,76] .[76,77] name[77,80] ([80,81] name[81,82] ([82,83] void[83,87] num[88,89] ,[89,90] void[90,94] num[95,96] ,[96,97] string[97,104|98,103]="third" ,[104,105] string[105,113|106,112]="fourth" )[113,114] .[114,115] name[115,119] ([119,120] )[120,121] .[121,122] name[122,127] .[127,128] name[128,132] ([132,133] )[133,134] ,[134,135] name[135,136] ([136,137] )[137,138] .[138,139] name[139,143] ([143,144] )[144,145] .[145,146] name[146,151] .[151,152] name[152,156] ([156,157] )[157,158] )[158,159] }[159,160] ([160,161] )[161,162] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body: ExpressionStatement[0,162]
    expression: UnaryExpression[0,162] prefix operator="!"
      argument: CallExpression[1,162]
        callee: FunctionExpression[1,160]
          body: BlockStatement[11,160]
            body[0]: FunctionDeclaration[12,69] generator
              id: Identifier[21,22] name="g"
              params[0]: AssignmentPattern[23,37]
                left: Identifier[23,24] name="x"
                right: MemberExpression[25,37] computed
                  object: Identifier[25,34] name="arguments"
                  property: Literal[35,36] value=2 raw="2"
              params[1]: AssignmentPattern[38,52]
                left: Identifier[38,39] name="y"
                right: MemberExpression[40,52] computed
                  object: Identifier[40,49] name="arguments"
                  property: Literal[50,51] value=3 raw="3"
              params[2]: Identifier[53,54] name="z"
              body: BlockStatement[55,69]
                body: ExpressionStatement[56,68]
                  expression: YieldExpression[56,68]
                    argument: ArrayExpression[61,68]
                      elements[0]: Identifier[62,63] name="x"
                      elements[1]: Identifier[64,65] name="y"
                      elements[2]: Identifier[66,67] name="z"
            body[1]: ExpressionStatement[69,159]
              expression: CallExpression[69,159]
                callee: MemberExpression[69,80]
                  object: Identifier[69,76] name="console"
                  property: Identifier[77,80] name="log"
                arguments[0]: CallExpression[81,134]
                  callee: MemberExpression[81,132]
                    object: MemberExpression[81,127]
                      object: CallExpression[81,121]
                        callee: MemberExpression[81,119]
                          object: CallExpression[81,114]
                            callee: Identifier[81,82] name="g"
                            arguments[0]: UnaryExpression[83,89] prefix operator="void"
                              argument: Literal[88,89] value=0 raw="0"
                            arguments[1]: UnaryExpression[90,96] prefix operator="void"
                              argument: Literal[95,96] value=0 raw="0"
                            arguments[2]: Literal[97,104] value="third" raw="'third'"
                            arguments[3]: Literal[105,113] value="fourth" raw="'fourth'"
                          property: Identifier[115,119] name="next"
                      property: Identifier[122,127] name="value"
                    property: Identifier[128,132] name="join"
                arguments[1]: CallExpression[135,158]
                  callee: MemberExpression[135,156]
                    object: MemberExpression[135,151]
                      object: CallExpression[135,145]
                        callee: MemberExpression[135,143]
                          object: CallExpression[135,138]
                            callee: Identifier[135,136] name="g"
                          property: Identifier[139,143] name="next"
                      property: Identifier[146,151] name="value"
                    property: Identifier[152,156] name="join"
```

## prints {"mode":"beautify"}: code

```
!function () {
  function* g(x = arguments[2], y = arguments[3], z) {
    yield [x, y, z];
  }
  console.log(
    g(void 0, void 0, "third", "fourth").next().value.join(),
    g().next().value.join()
  );
}();
```

## prints {"mode":"minify"}: code

```
!function(){function*g(x=arguments[2],y=arguments[3],z){yield[x,y,z]}console.log(g(void 0,void 0,"third","fourth").next().value.join(),g().next().value.join())}();
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
!function(){function*n(n=arguments[2],o=arguments[3],e){yield[n,o,e]}console.log(n(void 0,void 0,"third","fourth").next().value.join(),n().next().value.join())}();
```

## prints {"mode":"copy"}: code

```
!function(){function*g(x=arguments[2],y=arguments[3],z){yield[x,y,z]}console.log(g(void 0,void 0,'third','fourth').next().value.join(),g().next().value.join())}()
```
