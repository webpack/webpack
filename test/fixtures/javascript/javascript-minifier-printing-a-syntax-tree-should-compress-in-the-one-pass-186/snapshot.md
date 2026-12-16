## tokenizes: tokens

```
name[0,1] =[1,2] string[2,8|3,7]="PASS" ;[8,9] name[9,16] .[16,17] name[17,20] ([20,21] {[21,22] name[22,23] :[23,24] string[24,30|25,29]="FAIL" ,[30,31] name[31,32] :[32,33] function[33,41] ([41,42] )[42,43] {[43,44] return[44,50] function[51,59] ([59,60] name[60,61] )[61,62] {[62,63] return[63,69] name[70,71] .[71,72] name[72,73] }[73,74] ([74,75] ([75,76] name[76,82] ,[82,83] ([83,84] name[84,90] ,[90,91] function[91,99] ([99,100] )[100,101] {[101,102] return[102,108] this[109,113] }[113,114] ([114,115] )[115,116] )[116,117] )[117,118] )[118,119] }[119,120] }[120,121] .[121,122] name[122,123] ([123,124] )[124,125] )[125,126] end=126
```

## parses: tree

```
Program[0,126] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="a"
      right: Literal[2,8] value="PASS" raw="\"PASS\""
  body[1]: ExpressionStatement[9,126]
    expression: CallExpression[9,126]
      callee: MemberExpression[9,20]
        object: Identifier[9,16] name="console"
        property: Identifier[17,20] name="log"
      arguments: CallExpression[21,125]
        callee: MemberExpression[21,123]
          object: ObjectExpression[21,121]
            properties[0]: Property[22,30] kind="init"
              key: Identifier[22,23] name="a"
              value: Literal[24,30] value="FAIL" raw="\"FAIL\""
            properties[1]: Property[31,120] kind="init"
              key: Identifier[31,32] name="b"
              value: FunctionExpression[33,120]
                body: BlockStatement[43,120]
                  body: ReturnStatement[44,119]
                    argument: CallExpression[51,119]
                      callee: FunctionExpression[51,74]
                        params: Identifier[60,61] name="c"
                        body: BlockStatement[62,74]
                          body: ReturnStatement[63,73]
                            argument: MemberExpression[70,73]
                              object: Identifier[70,71] name="c"
                              property: Identifier[72,73] name="a"
                      arguments: SequenceExpression[76,117]
                        expressions[0]: Identifier[76,82] name="String"
                        expressions[1]: SequenceExpression[84,116]
                          expressions[0]: Identifier[84,90] name="Object"
                          expressions[1]: CallExpression[91,116]
                            callee: FunctionExpression[91,114]
                              body: BlockStatement[101,114]
                                body: ReturnStatement[102,113]
                                  argument: ThisExpression[109,113]
          property: Identifier[122,123] name="b"
```

## prints {"mode":"beautify"}: code

```
a = "PASS";
console.log(
  {
    a: "FAIL",
    b: function () {
      return function (c) {
        return c.a;
      }(
        (
          String,
          Object,
          function () {
            return this;
          }()
        )
      );
    },
  }.b()
);
```

## prints {"mode":"minify"}: code

```
a="PASS";console.log({a:"FAIL",b:function(){return function(c){return c.a}((String,Object,function(){return this}()))}}.b());
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
a="PASS",console.log((String,function(){return this}()).a);
```

## prints {"mode":"copy"}: code

```
a="PASS";console.log({a:"FAIL",b:function(){return function(c){return c.a}((String,(Object,function(){return this}())))}}.b())
```
