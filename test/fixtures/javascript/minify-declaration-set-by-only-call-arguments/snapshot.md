## tokenizes: tokens

```
comment[0,67|2,67|0,2]// function[68,76] name[77,83] ([83,84] name[84,89] )[89,90] {[91,92] name[94,101] .[101,102] name[102,105] ([105,106] typeof[106,112] name[113,118] ,[118,119] name[120,125] &&[126,128] name[129,134] .[134,135] name[135,141] )[141,142] ;[142,143] }[144,145] function[146,154] name[155,160] ([160,161] )[161,162] {[163,164] name[166,169] name[170,179] ;[179,180] function[182,190] name[191,197] ([197,198] )[198,199] {[200,201] name[204,213] =[214,215] num[216,217] ;[217,218] name[221,227] ([227,228] name[228,237] )[237,238] ;[238,239] }[241,242] name[244,250] ([250,251] )[251,252] ;[252,253] name[255,261] ([261,262] name[262,271] )[271,272] ;[272,273] }[274,275] name[276,281] ([281,282] num[282,283] )[283,284] ;[284,285] function[286,294] name[295,300] ([300,301] )[301,302] {[303,304] name[306,309] name[310,315] ;[315,316] function[318,326] name[327,335] ([335,336] )[336,337] {[338,339] name[342,347] =[348,349] num[350,351] ;[351,352] name[355,361] ([361,362] name[362,367] )[367,368] ;[368,369] }[371,372] name[374,382] ([382,383] )[383,384] ;[384,385] name[387,393] ([393,394] name[394,399] )[399,400] ;[400,401] }[402,403] name[404,409] ([409,410] )[410,411] ;[411,412] end=413
```

## parses: tree

```
Program[0,413] sourceType="script"
  body[0]: FunctionDeclaration[68,145]
    id: Identifier[77,83] name="report"
    params: Identifier[84,89] name="value"
    body: BlockStatement[91,145]
      body: ExpressionStatement[94,143]
        expression: CallExpression[94,142]
          callee: MemberExpression[94,105]
            object: Identifier[94,101] name="console"
            property: Identifier[102,105] name="log"
          arguments[0]: UnaryExpression[106,118] prefix operator="typeof"
            argument: Identifier[113,118] name="value"
          arguments[1]: LogicalExpression[120,141] operator="&&"
            left: Identifier[120,125] name="value"
            right: MemberExpression[129,141]
              object: Identifier[129,134] name="value"
              property: Identifier[135,141] name="length"
  body[1]: FunctionDeclaration[146,275]
    id: Identifier[155,160] name="outer"
    body: BlockStatement[163,275]
      body[0]: VariableDeclaration[166,180] kind="let"
        declarations: VariableDeclarator[170,179]
          id: Identifier[170,179] name="arguments"
      body[1]: FunctionDeclaration[182,242]
        id: Identifier[191,197] name="setOwn"
        body: BlockStatement[200,242]
          body[0]: ExpressionStatement[204,218]
            expression: AssignmentExpression[204,217] operator="="
              left: Identifier[204,213] name="arguments"
              right: Literal[216,217] value=1 raw="1"
          body[1]: ExpressionStatement[221,239]
            expression: CallExpression[221,238]
              callee: Identifier[221,227] name="report"
              arguments: Identifier[228,237] name="arguments"
      body[2]: ExpressionStatement[244,253]
        expression: CallExpression[244,252]
          callee: Identifier[244,250] name="setOwn"
      body[3]: ExpressionStatement[255,273]
        expression: CallExpression[255,272]
          callee: Identifier[255,261] name="report"
          arguments: Identifier[262,271] name="arguments"
  body[2]: ExpressionStatement[276,285]
    expression: CallExpression[276,284]
      callee: Identifier[276,281] name="outer"
      arguments: Literal[282,283] value=5 raw="5"
  body[3]: FunctionDeclaration[286,403]
    id: Identifier[295,300] name="other"
    body: BlockStatement[303,403]
      body[0]: VariableDeclaration[306,316] kind="let"
        declarations: VariableDeclarator[310,315]
          id: Identifier[310,315] name="shown"
      body[1]: FunctionDeclaration[318,372]
        id: Identifier[327,335] name="setShown"
        body: BlockStatement[338,372]
          body[0]: ExpressionStatement[342,352]
            expression: AssignmentExpression[342,351] operator="="
              left: Identifier[342,347] name="shown"
              right: Literal[350,351] value=2 raw="2"
          body[1]: ExpressionStatement[355,369]
            expression: CallExpression[355,368]
              callee: Identifier[355,361] name="report"
              arguments: Identifier[362,367] name="shown"
      body[2]: ExpressionStatement[374,385]
        expression: CallExpression[374,384]
          callee: Identifier[374,382] name="setShown"
      body[3]: ExpressionStatement[387,401]
        expression: CallExpression[387,400]
          callee: Identifier[387,393] name="report"
          arguments: Identifier[394,399] name="shown"
  body[4]: ExpressionStatement[404,412]
    expression: CallExpression[404,411]
      callee: Identifier[404,409] name="other"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (6:5)
```

## prints {"mode":"minify","compress":{},"mangle":false,"sourceType":"script"}: code

```
function report(value){console.log(typeof value,value&&value.length)}function outer(){let arguments;!function(){report(arguments=1)}(),report(arguments)}outer(5);function other(){report(2),report(2)}other();
```

## prints {"mode":"minify","compress":{},"mangle":true,"sourceType":"script"}: code

```
function report(e){console.log(typeof e,e&&e.length)}function outer(){let arguments;!function(){report(arguments=1)}(),report(arguments)}outer(5);function other(){report(2),report(2)}other();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script"}: code

```
function report(value){console.log(typeof value,value&&value.length)}!function(){let arguments;!function(){report(arguments=1)}(),report(arguments)}(5),report(2),report(2);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true},"sourceType":"script"}: code

```
function e(e){console.log(typeof e,e&&e.length)}!function(){let arguments;!function(){e(arguments=1)}(),e(arguments)}(5),e(2),e(2);
```
