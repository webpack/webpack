## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] [[8,9] num[10,11] ,[11,12] num[13,14] ,[14,15] name[16,19] ,[19,20] name[21,29] ,[29,30] null[31,35] ,[35,36] name[37,46] ,[46,47] true[48,52] ,[52,53] false[54,59] ,[59,60] string[61,63|62,62]="" ,[63,64] string[65,70|66,69]="foo" ,[70,71] regexp[72,77|73,76]=/foo/ ][78,79] ;[79,80] name[89,90] .[90,91] name[91,98] ([98,99] function[99,107] ([107,108] name[108,109] )[109,110] {[111,112] name[125,126] .[126,127] name[127,134] ([134,135] function[135,143] ([143,144] name[144,145] )[145,146] {[147,148] name[165,172] .[172,173] name[173,176] ([176,177] +/-[198,199] ([199,200] name[200,201] *[201,202] name[202,203] )[203,204] ,[204,205] +/-[226,227] ([227,228] name[228,229] /[229,230] name[230,231] )[231,232] ,[232,233] +/-[254,255] ([255,256] name[256,257] %[257,258] name[258,259] )[259,260] ,[260,261] +/-[282,283] ([283,284] name[284,285] *[285,286] name[286,287] )[287,288] ,[288,289] +/-[310,311] ([311,312] name[312,313] /[313,314] name[314,315] )[315,316] ,[316,317] +/-[338,339] ([339,340] name[340,341] %[341,342] name[342,343] )[343,344] )[361,362] ;[362,363] }[376,377] )[377,378] ;[378,379] }[388,389] )[389,390] ;[390,391] end=392
```

## parses: tree

```
Program[0,392] sourceType="module"
  body[0]: VariableDeclaration[0,80] kind="var"
    declarations: VariableDeclarator[4,79]
      id: Identifier[4,5] name="v"
      init: ArrayExpression[8,79]
        elements[0]: Literal[10,11] value=0 raw="0"
        elements[1]: Literal[13,14] value=1 raw="1"
        elements[2]: Identifier[16,19] name="NaN"
        elements[3]: Identifier[21,29] name="Infinity"
        elements[4]: Literal[31,35] raw="null"
        elements[5]: Identifier[37,46] name="undefined"
        elements[6]: Literal[48,52] value=true raw="true"
        elements[7]: Literal[54,59] value=false raw="false"
        elements[8]: Literal[61,63] raw="\"\""
        elements[9]: Literal[65,70] value="foo" raw="\"foo\""
        elements[10]: Literal[72,77] raw="/foo/"
  body[1]: ExpressionStatement[89,391]
    expression: CallExpression[89,390]
      callee: MemberExpression[89,98]
        object: Identifier[89,90] name="v"
        property: Identifier[91,98] name="forEach"
      arguments: FunctionExpression[99,389]
        params: Identifier[108,109] name="x"
        body: BlockStatement[111,389]
          body: ExpressionStatement[125,379]
            expression: CallExpression[125,378]
              callee: MemberExpression[125,134]
                object: Identifier[125,126] name="v"
                property: Identifier[127,134] name="forEach"
              arguments: FunctionExpression[135,377]
                params: Identifier[144,145] name="y"
                body: BlockStatement[147,377]
                  body: ExpressionStatement[165,363]
                    expression: CallExpression[165,362]
                      callee: MemberExpression[165,176]
                        object: Identifier[165,172] name="console"
                        property: Identifier[173,176] name="log"
                      arguments[0]: UnaryExpression[198,204] prefix operator="+"
                        argument: BinaryExpression[200,203] operator="*"
                          left: Identifier[200,201] name="x"
                          right: Identifier[202,203] name="y"
                      arguments[1]: UnaryExpression[226,232] prefix operator="+"
                        argument: BinaryExpression[228,231] operator="/"
                          left: Identifier[228,229] name="x"
                          right: Identifier[230,231] name="y"
                      arguments[2]: UnaryExpression[254,260] prefix operator="+"
                        argument: BinaryExpression[256,259] operator="%"
                          left: Identifier[256,257] name="x"
                          right: Identifier[258,259] name="y"
                      arguments[3]: UnaryExpression[282,288] prefix operator="-"
                        argument: BinaryExpression[284,287] operator="*"
                          left: Identifier[284,285] name="x"
                          right: Identifier[286,287] name="y"
                      arguments[4]: UnaryExpression[310,316] prefix operator="-"
                        argument: BinaryExpression[312,315] operator="/"
                          left: Identifier[312,313] name="x"
                          right: Identifier[314,315] name="y"
                      arguments[5]: UnaryExpression[338,344] prefix operator="-"
                        argument: BinaryExpression[340,343] operator="%"
                          left: Identifier[340,341] name="x"
                          right: Identifier[342,343] name="y"
```

## prints {"mode":"beautify"}: code

```
var v = [0, 1, NaN, Infinity, null, undefined, true, false, "", "foo", /foo/];
v.forEach(function (x) {
  v.forEach(function (y) {
    console.log(+(x * y), +(x / y), +(x % y), -(x * y), -(x / y), -(x % y));
  });
});
```

## prints {"mode":"minify"}: code

```
var v=[0,1,NaN,Infinity,null,undefined,true,false,"","foo",/foo/];v.forEach(function(x){v.forEach(function(y){console.log(+(x*y),+(x/y),+(x%y),-(x*y),-(x/y),-(x%y))})});
```

## prints {"compress":{"defaults":false},"mangle":false,"mode":"minify"}: code

```
var v=[0,1,NaN,1/0,null,void 0,!0,!1,"","foo",/foo/];v.forEach(function(x){v.forEach(function(y){console.log(+(x*y),+(x/y),+(x%y),-(x*y),-(x/y),-(x%y))})});
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
var v=[0,1,NaN,1/0,null,void 0,!0,!1,``,`foo`,/foo/];v.forEach(function(o){v.forEach(function(n){console.log(+(o*n),+(o/n),+(o%n),-(o*n),-(o/n),-(o%n))})});
```

## prints {"mode":"copy"}: code

```
var v = [ 0, 1, NaN, Infinity, null, undefined, true, false, "", "foo", /foo/ ];
        v.forEach(function(x) {
            v.forEach(function(y) {
                console.log(
                    +(x*y),
                    +(x/y),
                    +(x%y),
                    -(x*y),
                    -(x/y),
                    -(x%y)
                );
            });
        });

```

## prints {"mode":"minify","compress":{"defaults":false},"mangle":false,"ecma":2020}: code

```
var v=[0,1,NaN,1/0,null,void 0,!0,!1,``,`foo`,/foo/];v.forEach(function(x){v.forEach(function(y){console.log(+(x*y),+(x/y),+(x%y),-(x*y),-(x/y),-(x%y))})});
```
