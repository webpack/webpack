## tokenizes: tokens

```
var[0,3] name[4,11] =[12,13] [[14,15] ][15,16] ;[16,17] ([18,19] function[19,27] name[28,35] ([35,36] name[36,41] )[41,42] {[43,44] name[46,53] .[53,54] name[54,58] ([58,59] name[59,66] .[66,67] name[67,73] )[73,74] ;[74,75] }[76,77] )[77,78] ([78,79] )[79,80] ;[80,81] var[82,85] name[86,91] =[92,93] function[94,102] name[103,108] ([108,109] name[109,114] ,[114,115] name[116,122] )[122,123] {[124,125] return[127,133] name[134,139] .[139,140] name[140,146] ;[146,147] }[148,149] ;[149,150] name[151,158] .[158,159] name[159,163] ([163,164] name[164,169] ([169,170] )[170,171] )[171,172] ;[172,173] if[174,176] ([177,178] name[178,185] .[185,186] name[186,192] )[192,193] {[194,195] name[197,201] :[201,202] function[203,211] name[212,216] ([216,217] )[217,218] {[219,220] }[220,221] }[222,223] name[224,231] .[231,232] name[232,235] ([235,236] name[236,243] .[243,244] name[244,248] ([248,249] )[249,250] )[250,251] ;[251,252] end=253
```

## parses: tree

```
Program[0,253] sourceType="script"
  body[0]: VariableDeclaration[0,17] kind="var"
    declarations: VariableDeclarator[4,16]
      id: Identifier[4,11] name="lengths"
      init: ArrayExpression[14,16]
  body[1]: ExpressionStatement[18,81]
    expression: CallExpression[18,80]
      callee: FunctionExpression[19,77]
        id: Identifier[28,35] name="measure"
        params: Identifier[36,41] name="first"
        body: BlockStatement[43,77]
          body: ExpressionStatement[46,75]
            expression: CallExpression[46,74]
              callee: MemberExpression[46,58]
                object: Identifier[46,53] name="lengths"
                property: Identifier[54,58] name="push"
              arguments: MemberExpression[59,73]
                object: Identifier[59,66] name="measure"
                property: Identifier[67,73] name="length"
  body[2]: VariableDeclaration[82,150] kind="var"
    declarations: VariableDeclarator[86,149]
      id: Identifier[86,91] name="named"
      init: FunctionExpression[94,149]
        id: Identifier[103,108] name="count"
        params[0]: Identifier[109,114] name="first"
        params[1]: Identifier[116,122] name="second"
        body: BlockStatement[124,149]
          body: ReturnStatement[127,147]
            argument: MemberExpression[134,146]
              object: Identifier[134,139] name="count"
              property: Identifier[140,146] name="length"
  body[3]: ExpressionStatement[151,173]
    expression: CallExpression[151,172]
      callee: MemberExpression[151,163]
        object: Identifier[151,158] name="lengths"
        property: Identifier[159,163] name="push"
      arguments: CallExpression[164,171]
        callee: Identifier[164,169] name="named"
  body[4]: IfStatement[174,223]
    test: MemberExpression[178,192]
      object: Identifier[178,185] name="lengths"
      property: Identifier[186,192] name="length"
    consequent: BlockStatement[194,223]
      body: LabeledStatement[197,221]
        label: Identifier[197,201] name="skip"
        body: FunctionDeclaration[203,221]
          id: Identifier[212,216] name="kept"
          body: BlockStatement[219,221]
  body[5]: ExpressionStatement[224,252]
    expression: CallExpression[224,251]
      callee: MemberExpression[224,235]
        object: Identifier[224,231] name="console"
        property: Identifier[232,235] name="log"
      arguments: CallExpression[236,250]
        callee: MemberExpression[236,248]
          object: Identifier[236,243] name="lengths"
          property: Identifier[244,248] name="join"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (10:7)
```

## prints {"mode":"minify","compress":{"keep_fargs":false},"mangle":false}: code

```
var lengths=[];(function measure(first){lengths.push(measure.length)})();var named=function count(first,second){return count.length};lengths.push(named());if(lengths.length){skip:function kept(){}}console.log(lengths.join());
```

## prints {"mode":"minify","compress":{"keep_fargs":false,"toplevel":true}}: code

```
var lengths=[];(function n(e){lengths.push(n.length)})();lengths.push(function n(e,t){return n.length}());if(lengths.length){n:function kept(){}}console.log(lengths.join());
```
