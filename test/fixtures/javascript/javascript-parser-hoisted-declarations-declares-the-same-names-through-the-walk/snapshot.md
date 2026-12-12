## tokenizes: tokens

```
var[1,4] name[5,11] ;[11,12] try[13,16] {[17,18] var[19,22] name[23,34] =[35,36] num[37,38] ;[38,39] }[40,41] finally[42,49] {[50,51] }[52,53] try[54,57] {[58,59] var[60,63] name[64,77] =[78,79] num[80,81] ;[81,82] }[83,84] catch[85,90] ([91,92] name[92,97] )[97,98] {[99,100] }[101,102] for[103,106] ([107,108] ;[108,109] name[110,116] ;[116,117] )[118,119] {[120,121] var[122,125] name[126,137] =[138,139] num[140,141] ;[141,142] }[143,144] for[145,148] ([149,150] name[150,156] in[157,159] {[160,161] }[162,163] )[163,164] {[165,166] var[167,170] name[171,186] =[187,188] num[189,190] ;[190,191] }[192,193] for[194,197] ([198,199] name[199,205] name[206,208] [[209,210] ][211,212] )[212,213] {[214,215] var[216,219] name[220,235] =[236,237] num[238,239] ;[239,240] }[241,242] end=243
```

## parses: tree

```
Program[0,243] sourceType="module"
  body[0]: VariableDeclaration[1,12] kind="var"
    declarations: VariableDeclarator[5,11]
      id: Identifier[5,11] name="target"
  body[1]: TryStatement[13,53]
    block: BlockStatement[17,41]
      body: VariableDeclaration[19,39] kind="var"
        declarations: VariableDeclarator[23,38]
          id: Identifier[23,34] name="fromTryOnly"
          init: Literal[37,38] value=1 raw="1"
    finalizer: BlockStatement[50,53]
  body[2]: TryStatement[54,102]
    block: BlockStatement[58,84]
      body: VariableDeclaration[60,82] kind="var"
        declarations: VariableDeclarator[64,81]
          id: Identifier[64,77] name="fromTryCaught"
          init: Literal[80,81] value=1 raw="1"
    handler: CatchClause[85,102]
      param: Identifier[92,97] name="error"
      body: BlockStatement[99,102]
  body[3]: ForStatement[103,144]
    test: Identifier[110,116] name="target"
    body: BlockStatement[120,144]
      body: VariableDeclaration[122,142] kind="var"
        declarations: VariableDeclarator[126,141]
          id: Identifier[126,137] name="fromBareFor"
          init: Literal[140,141] value=1 raw="1"
  body[4]: ForInStatement[145,193]
    left: Identifier[150,156] name="target"
    right: ObjectExpression[160,163]
    body: BlockStatement[165,193]
      body: VariableDeclaration[167,191] kind="var"
        declarations: VariableDeclarator[171,190]
          id: Identifier[171,186] name="fromForInTarget"
          init: Literal[189,190] value=1 raw="1"
  body[5]: ForOfStatement[194,242]
    left: Identifier[199,205] name="target"
    right: ArrayExpression[209,212]
    body: BlockStatement[214,242]
      body: VariableDeclaration[216,240] kind="var"
        declarations: VariableDeclarator[220,239]
          id: Identifier[220,235] name="fromForOfTarget"
          init: Literal[238,239] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var target;
try {
  var fromTryOnly = 1;
} finally {}
try {
  var fromTryCaught = 1;
} catch (error) {}
for (;target;) {
  var fromBareFor = 1;
}
for (target in {}) {
  var fromForInTarget = 1;
}
for (target of []) {
  var fromForOfTarget = 1;
}
```

## prints {"mode":"minify"}: code

```
var target;try{var fromTryOnly=1}finally{}try{var fromTryCaught=1}catch(error){}for(;target;){var fromBareFor=1}for(target in{}){var fromForInTarget=1}for(target of[]){var fromForOfTarget=1}
```

## prints {"mode":"copy"}: code

```

var target;
try { var fromTryOnly = 1; } finally { }
try { var fromTryCaught = 1; } catch (error) { }
for (; target; ) { var fromBareFor = 1; }
for (target in { }) { var fromForInTarget = 1; }
for (target of [ ]) { var fromForOfTarget = 1; }

```
