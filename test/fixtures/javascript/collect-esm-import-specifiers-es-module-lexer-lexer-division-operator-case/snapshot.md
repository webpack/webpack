## tokenizes: tokens

```
function[7,15] name[16,19] ([19,20] name[20,21] )[21,22] {[22,23] if[32,34] ([34,35] name[35,36] </>/<=/>=[36,38] num[38,39] )[39,40] {[40,41] name[41,42] [[42,43] name[43,44] ++/--[44,46] ][46,47] =[47,48] name[48,49] ;[49,50] name[50,51] </>/<=/>=[51,53] name[53,54] .[54,55] name[55,60] &&[60,62] ([62,63] name[63,64] =[64,65] num[65,66] )[66,67] }[67,68] else[68,72] {[72,73] name[73,74] .[74,75] name[75,79] ([79,80] name[80,81] )[81,82] ;[82,83] name[83,84] .[84,85] name[85,91] </>/<=/>=[91,93] name[93,94] .[94,95] name[95,100] &&[100,102] ([102,103] name[103,104] =[104,105] num[105,106] )[106,107] }[107,108] regexp[108,123|109,122]=/^(DBG|TICK): / .[123,124] name[124,128] ([128,129] name[129,130] )[130,131] ||[131,133] name[133,134] .[134,135] name[135,141] .[141,142] name[142,146] ([146,147] num[147,150] ,[150,151] name[151,152] .[152,153] name[153,158] ([158,159] num[159,160] ,[160,161] num[161,164] )[164,165] )[165,166] ;[166,167] }[174,175] ([183,184] function[184,192] ([192,193] name[193,194] )[194,195] {[195,196] }[203,204] )[204,205] ([205,206] )[206,207] ;[207,208] end=213
```

## parses: tree

```
Program[0,213] sourceType="module"
  body[0]: FunctionDeclaration[7,175]
    id: Identifier[16,19] name="log"
    params: Identifier[20,21] name="r"
    body: BlockStatement[22,175]
      body[0]: IfStatement[32,108]
        test: BinaryExpression[35,39] operator=">="
          left: Identifier[35,36] name="g"
          right: Literal[38,39] value=0 raw="0"
        consequent: BlockStatement[40,68]
          body[0]: ExpressionStatement[41,50]
            expression: AssignmentExpression[41,49] operator="="
              left: MemberExpression[41,47] computed
                object: Identifier[41,42] name="u"
                property: UpdateExpression[43,46] operator="++"
                  argument: Identifier[43,44] name="g"
              right: Identifier[48,49] name="m"
          body[1]: ExpressionStatement[50,67]
            expression: LogicalExpression[50,67] operator="&&"
              left: BinaryExpression[50,60] operator=">="
                left: Identifier[50,51] name="g"
                right: MemberExpression[53,60]
                  object: Identifier[53,54] name="n"
                  property: Identifier[55,60] name="logSz"
              right: AssignmentExpression[63,66] operator="="
                left: Identifier[63,64] name="g"
                right: Literal[65,66] value=0 raw="0"
        alternate: BlockStatement[72,108]
          body[0]: ExpressionStatement[73,83]
            expression: CallExpression[73,82]
              callee: MemberExpression[73,79]
                object: Identifier[73,74] name="u"
                property: Identifier[75,79] name="push"
              arguments: Identifier[80,81] name="m"
          body[1]: ExpressionStatement[83,107]
            expression: LogicalExpression[83,107] operator="&&"
              left: BinaryExpression[83,100] operator=">="
                left: MemberExpression[83,91]
                  object: Identifier[83,84] name="u"
                  property: Identifier[85,91] name="length"
                right: MemberExpression[93,100]
                  object: Identifier[93,94] name="n"
                  property: Identifier[95,100] name="logSz"
              right: AssignmentExpression[103,106] operator="="
                left: Identifier[103,104] name="g"
                right: Literal[105,106] value=0 raw="0"
      body[1]: ExpressionStatement[108,167]
        expression: LogicalExpression[108,166] operator="||"
          left: CallExpression[108,131]
            callee: MemberExpression[108,128]
              object: Literal[108,123] raw="/^(DBG|TICK): /"
              property: Identifier[124,128] name="test"
            arguments: Identifier[129,130] name="r"
          right: CallExpression[133,166]
            callee: MemberExpression[133,146]
              object: MemberExpression[133,141]
                object: Identifier[133,134] name="t"
                property: Identifier[135,141] name="Ticker"
              property: Identifier[142,146] name="tick"
            arguments[0]: Literal[147,150] value=454 raw="454"
            arguments[1]: CallExpression[151,165]
              callee: MemberExpression[151,158]
                object: Identifier[151,152] name="o"
                property: Identifier[153,158] name="slice"
              arguments[0]: Literal[159,160] value=0 raw="0"
              arguments[1]: Literal[161,164] value=200 raw="200"
  body[1]: ExpressionStatement[183,208]
    expression: CallExpression[183,207]
      callee: FunctionExpression[184,204]
        params: Identifier[193,194] name="n"
        body: BlockStatement[195,204]
```

## prints {"mode":"beautify"}: code

```
function log(r) {
  if (g >= 0) {
    u[g++] = m;
    g >= n.logSz && (g = 0);
  } else {
    u.push(m);
    u.length >= n.logSz && (g = 0);
  }
  /^(DBG|TICK): /.test(r) || t.Ticker.tick(454, o.slice(0, 200));
}

(function (n) {})();
```

## prints {"mode":"minify"}: code

```
function log(r){if(g>=0){u[g++]=m;g>=n.logSz&&(g=0)}else{u.push(m);u.length>=n.logSz&&(g=0)}/^(DBG|TICK): /.test(r)||t.Ticker.tick(454,o.slice(0,200))}(function(n){})();
```

## prints {"mode":"copy"}: code

```

      function log(r){
        if(g>=0){u[g++]=m;g>=n.logSz&&(g=0)}else{u.push(m);u.length>=n.logSz&&(g=0)}/^(DBG|TICK): /.test(r)||t.Ticker.tick(454,o.slice(0,200));
      }

      (function(n){
      })();
    
```
