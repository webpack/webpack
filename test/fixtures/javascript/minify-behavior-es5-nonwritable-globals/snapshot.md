## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,91] =[92,93] num[94,95] ;[95,96] var[97,100] name[101,104] =[105,106] num[107,108] ;[108,109] var[110,113] name[114,122] =[123,124] num[125,126] ;[126,127] name[128,135] .[135,136] name[136,139] ([139,140] name[140,149] ,[149,150] name[151,154] ,[154,155] name[156,164] )[164,165] ;[165,166] name[167,176] =[177,178] num[179,180] ;[180,181] name[182,185] =[186,187] num[188,189] ;[189,190] name[191,199] =[200,201] num[202,203] ;[203,204] name[205,212] .[212,213] name[213,216] ([216,217] name[217,226] ,[226,227] name[228,231] ,[231,232] name[233,241] )[241,242] ;[242,243] name[244,251] .[251,252] name[252,255] ([255,256] typeof[256,262] name[263,272] ,[272,273] name[274,277] ==/!=/===/!==[278,281] name[282,285] ,[285,286] name[287,295] </>/<=/>=[296,297] num[298,299] )[299,300] ;[300,301] ([302,303] function[303,311] ([312,313] )[313,314] {[315,316] name[318,325] .[325,326] name[326,329] ([329,330] name[330,339] ,[339,340] name[341,344] ,[344,345] name[346,354] )[354,355] ;[355,356] }[357,358] )[358,359] ([359,360] )[360,361] ;[361,362] end=363
```

## parses: tree

```
Program[0,363] sourceType="script"
  body[0]: VariableDeclaration[78,96] kind="var"
    declarations: VariableDeclarator[82,95]
      id: Identifier[82,91] name="undefined"
      init: Literal[94,95] value=1 raw="1"
  body[1]: VariableDeclaration[97,109] kind="var"
    declarations: VariableDeclarator[101,108]
      id: Identifier[101,104] name="NaN"
      init: Literal[107,108] value=2 raw="2"
  body[2]: VariableDeclaration[110,127] kind="var"
    declarations: VariableDeclarator[114,126]
      id: Identifier[114,122] name="Infinity"
      init: Literal[125,126] value=3 raw="3"
  body[3]: ExpressionStatement[128,166]
    expression: CallExpression[128,165]
      callee: MemberExpression[128,139]
        object: Identifier[128,135] name="console"
        property: Identifier[136,139] name="log"
      arguments[0]: Identifier[140,149] name="undefined"
      arguments[1]: Identifier[151,154] name="NaN"
      arguments[2]: Identifier[156,164] name="Infinity"
  body[4]: ExpressionStatement[167,181]
    expression: AssignmentExpression[167,180] operator="="
      left: Identifier[167,176] name="undefined"
      right: Literal[179,180] value=4 raw="4"
  body[5]: ExpressionStatement[182,190]
    expression: AssignmentExpression[182,189] operator="="
      left: Identifier[182,185] name="NaN"
      right: Literal[188,189] value=5 raw="5"
  body[6]: ExpressionStatement[191,204]
    expression: AssignmentExpression[191,203] operator="="
      left: Identifier[191,199] name="Infinity"
      right: Literal[202,203] value=6 raw="6"
  body[7]: ExpressionStatement[205,243]
    expression: CallExpression[205,242]
      callee: MemberExpression[205,216]
        object: Identifier[205,212] name="console"
        property: Identifier[213,216] name="log"
      arguments[0]: Identifier[217,226] name="undefined"
      arguments[1]: Identifier[228,231] name="NaN"
      arguments[2]: Identifier[233,241] name="Infinity"
  body[8]: ExpressionStatement[244,301]
    expression: CallExpression[244,300]
      callee: MemberExpression[244,255]
        object: Identifier[244,251] name="console"
        property: Identifier[252,255] name="log"
      arguments[0]: UnaryExpression[256,272] prefix operator="typeof"
        argument: Identifier[263,272] name="undefined"
      arguments[1]: BinaryExpression[274,285] operator="!=="
        left: Identifier[274,277] name="NaN"
        right: Identifier[282,285] name="NaN"
      arguments[2]: BinaryExpression[287,299] operator=">"
        left: Identifier[287,295] name="Infinity"
        right: Literal[298,299] value=0 raw="0"
  body[9]: ExpressionStatement[302,362]
    expression: CallExpression[302,361]
      callee: FunctionExpression[303,358]
        body: BlockStatement[315,358]
          body: ExpressionStatement[318,356]
            expression: CallExpression[318,355]
              callee: MemberExpression[318,329]
                object: Identifier[318,325] name="console"
                property: Identifier[326,329] name="log"
              arguments[0]: Identifier[330,339] name="undefined"
              arguments[1]: Identifier[341,344] name="NaN"
              arguments[2]: Identifier[346,354] name="Infinity"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var undefined=1;var NaN=2;var Infinity=3;console.log(undefined,NaN,Infinity);undefined=4;NaN=5;Infinity=6;console.log(undefined,NaN,Infinity);console.log(typeof undefined,NaN!==NaN,Infinity>0);(function(){console.log(undefined,NaN,Infinity)})();
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var undefined=1,NaN=2,Infinity=3;console.log(undefined,NaN,Infinity),undefined=4,NaN=5,Infinity=6,console.log(undefined,NaN,Infinity),console.log(typeof undefined,NaN!==NaN,Infinity>0),console.log(undefined,NaN,Infinity);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var undefined=1,NaN=2,Infinity=3;console.log(undefined,NaN,Infinity),undefined=4,NaN=5,Infinity=6,console.log(undefined,NaN,Infinity),console.log(typeof undefined,NaN!==NaN,Infinity>0),console.log(undefined,NaN,Infinity);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var undefined=1,NaN=2,Infinity=3;console.log(undefined,NaN,Infinity),undefined=4,NaN=5,Infinity=6,console.log(undefined,NaN,Infinity),console.log(typeof undefined,NaN!==NaN,Infinity>0),console.log(undefined,NaN,Infinity);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var undefined=1,NaN=2,Infinity=3
console.log(undefined,NaN,Infinity)
undefined=4
NaN=5
Infinity=6
console.log(undefined,NaN,Infinity)
console.log(typeof undefined,NaN!==NaN,Infinity>0)
console.log(undefined,NaN,Infinity)

```
