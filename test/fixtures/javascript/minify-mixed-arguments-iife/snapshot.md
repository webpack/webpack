## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] name[11,15] ,[15,16] name[17,20] )[20,21] {[22,23] name[28,35] .[35,36] name[36,39] ([39,40] [[40,41] name[50,59] [[59,60] string[60,64|61,63]="01" ][64,65] ,[65,66] name[75,84] [[84,85] +/-[85,86] num[86,87] ][87,88] ,[88,89] name[98,107] [[107,108] num[108,111] ][111,112] ,[112,113] name[122,131] [[131,132] num[132,136]=1e+21 ][136,137] ,[137,138] name[147,156] [[156,157] +/-[157,158] num[158,159] ][159,160] ,[160,161] name[170,179] [[179,180] num[180,181] ][181,182] ,[182,183] ][188,189] .[189,190] name[190,193] ([193,194] name[194,200] )[200,201] .[201,202] name[202,206] ([206,207] string[207,210|208,209]="," )[210,211] )[211,212] ;[212,213] }[214,215] )[215,216] ([216,217] string[217,223|218,222]="zero" ,[223,224] string[225,230|226,229]="one" )[230,231] ;[231,232] end=233
```

## parses: tree

```
Program[0,233] sourceType="module"
  body: ExpressionStatement[0,232]
    expression: CallExpression[0,231]
      callee: FunctionExpression[1,215]
        params[0]: Identifier[11,15] name="zero"
        params[1]: Identifier[17,20] name="one"
        body: BlockStatement[22,215]
          body: ExpressionStatement[28,213]
            expression: CallExpression[28,212]
              callee: MemberExpression[28,39]
                object: Identifier[28,35] name="console"
                property: Identifier[36,39] name="log"
              arguments: CallExpression[40,211]
                callee: MemberExpression[40,206]
                  object: CallExpression[40,201]
                    callee: MemberExpression[40,193]
                      object: ArrayExpression[40,189]
                        elements[0]: MemberExpression[50,65] computed
                          object: Identifier[50,59] name="arguments"
                          property: Literal[60,64] value="01" raw="\"01\""
                        elements[1]: MemberExpression[75,88] computed
                          object: Identifier[75,84] name="arguments"
                          property: UnaryExpression[85,87] prefix operator="-"
                            argument: Literal[86,87] value=1 raw="1"
                        elements[2]: MemberExpression[98,112] computed
                          object: Identifier[98,107] name="arguments"
                          property: Literal[108,111] value=1.5 raw="1.5"
                        elements[3]: MemberExpression[122,137] computed
                          object: Identifier[122,131] name="arguments"
                          property: Literal[132,136] value=1e+21 raw="1e21"
                        elements[4]: MemberExpression[147,160] computed
                          object: Identifier[147,156] name="arguments"
                          property: UnaryExpression[157,159] prefix operator="-"
                            argument: Literal[158,159] value=0 raw="0"
                        elements[5]: MemberExpression[170,182] computed
                          object: Identifier[170,179] name="arguments"
                          property: Literal[180,181] value=1 raw="1"
                      property: Identifier[190,193] name="map"
                    arguments: Identifier[194,200] name="String"
                  property: Identifier[202,206] name="join"
                arguments: Literal[207,210] value="," raw="\",\""
      arguments[0]: Literal[217,223] value="zero" raw="\"zero\""
      arguments[1]: Literal[225,230] value="one" raw="\"one\""
```

## prints {"mode":"beautify"}: code

```
(
  function (zero, one) {
    console.log(
      [
        arguments["01"],
        arguments[-1],
        arguments[1.5],
        arguments[1e21],
        arguments[-0],
        arguments[1]
      ].map(String)
        .join(",")
    );
  }
)("zero", "one");
```

## prints {"mode":"minify"}: code

```
(function(zero,one){console.log([arguments["01"],arguments[-1],arguments[1.5],arguments[1e21],arguments[-0],arguments[1]].map(String).join(","))})("zero","one");
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020,"mode":"minify"}: code

```
(function(n,e){console.log([arguments[`01`],arguments[-1],arguments[1.5],arguments[1e21],arguments[-0],arguments[1]].map(String).join(`,`))})(`zero`,`one`);
```

## prints {"mode":"copy"}: code

```
(function (zero, one) {
    console.log([
        arguments["01"],
        arguments[-1],
        arguments[1.5],
        arguments[1e21],
        arguments[-0],
        arguments[1],
    ].map(String).join(","));
})("zero", "one");

```
