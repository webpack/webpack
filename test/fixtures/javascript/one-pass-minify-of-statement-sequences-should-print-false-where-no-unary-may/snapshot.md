## tokenizes: tokens

```
try[0,3] {[3,4] new[4,7] true[8,12] }[12,13] catch[13,18] ([18,19] name[19,20] )[20,21] {[21,22] name[22,29] .[29,30] name[30,33] ([33,34] name[34,35] .[35,36] name[36,40] )[40,41] }[41,42] try[42,45] {[45,46] new[46,49] false[50,55] }[55,56] catch[56,61] ([61,62] name[62,63] )[63,64] {[64,65] name[65,72] .[72,73] name[73,76] ([76,77] name[77,78] .[78,79] name[79,83] )[83,84] }[84,85] name[85,92] .[92,93] name[93,96] ([96,97] false[97,102] .[102,103] name[103,104] ,[104,105] true[105,109] .[109,110] name[110,111] ,[111,112] false[112,117] **[117,119] num[119,120] ,[120,121] [[121,122] false[122,127] ][127,128] [[128,129] num[129,130] ][130,131] )[131,132] ;[132,133] try[133,136] {[136,137] false[137,142] ([142,143] )[143,144] }[144,145] catch[145,150] ([150,151] name[151,152] )[152,153] {[153,154] name[154,161] .[161,162] name[162,165] ([165,166] name[166,167] .[167,168] name[168,172] )[172,173] }[173,174] try[174,177] {[177,178] false[178,183] `[183,184] template[184,185] `[185,186] }[186,187] catch[187,192] ([192,193] name[193,194] )[194,195] {[195,196] name[196,203] .[203,204] name[204,207] ([207,208] name[208,209] .[209,210] name[210,214] )[214,215] }[215,216] end=216
```

## parses: tree

```
Program[0,216] sourceType="module"
  body[0]: TryStatement[0,42]
    block: BlockStatement[3,13]
      body: ExpressionStatement[4,12]
        expression: NewExpression[4,12]
          callee: Literal[8,12] value=true raw="true"
    handler: CatchClause[13,42]
      param: Identifier[19,20] name="e"
      body: BlockStatement[21,42]
        body: ExpressionStatement[22,41]
          expression: CallExpression[22,41]
            callee: MemberExpression[22,33]
              object: Identifier[22,29] name="console"
              property: Identifier[30,33] name="log"
            arguments: MemberExpression[34,40]
              object: Identifier[34,35] name="e"
              property: Identifier[36,40] name="name"
  body[1]: TryStatement[42,85]
    block: BlockStatement[45,56]
      body: ExpressionStatement[46,55]
        expression: NewExpression[46,55]
          callee: Literal[50,55] value=false raw="false"
    handler: CatchClause[56,85]
      param: Identifier[62,63] name="e"
      body: BlockStatement[64,85]
        body: ExpressionStatement[65,84]
          expression: CallExpression[65,84]
            callee: MemberExpression[65,76]
              object: Identifier[65,72] name="console"
              property: Identifier[73,76] name="log"
            arguments: MemberExpression[77,83]
              object: Identifier[77,78] name="e"
              property: Identifier[79,83] name="name"
  body[2]: ExpressionStatement[85,133]
    expression: CallExpression[85,132]
      callee: MemberExpression[85,96]
        object: Identifier[85,92] name="console"
        property: Identifier[93,96] name="log"
      arguments[0]: MemberExpression[97,104]
        object: Literal[97,102] value=false raw="false"
        property: Identifier[103,104] name="a"
      arguments[1]: MemberExpression[105,111]
        object: Literal[105,109] value=true raw="true"
        property: Identifier[110,111] name="a"
      arguments[2]: BinaryExpression[112,120] operator="**"
        left: Literal[112,117] value=false raw="false"
        right: Literal[119,120] value=2 raw="2"
      arguments[3]: MemberExpression[121,131] computed
        object: ArrayExpression[121,128]
          elements: Literal[122,127] value=false raw="false"
        property: Literal[129,130] value=0 raw="0"
  body[3]: TryStatement[133,174]
    block: BlockStatement[136,145]
      body: ExpressionStatement[137,144]
        expression: CallExpression[137,144]
          callee: Literal[137,142] value=false raw="false"
    handler: CatchClause[145,174]
      param: Identifier[151,152] name="e"
      body: BlockStatement[153,174]
        body: ExpressionStatement[154,173]
          expression: CallExpression[154,173]
            callee: MemberExpression[154,165]
              object: Identifier[154,161] name="console"
              property: Identifier[162,165] name="log"
            arguments: MemberExpression[166,172]
              object: Identifier[166,167] name="e"
              property: Identifier[168,172] name="name"
  body[4]: TryStatement[174,216]
    block: BlockStatement[177,187]
      body: ExpressionStatement[178,186]
        expression: TaggedTemplateExpression[178,186]
          tag: Literal[178,183] value=false raw="false"
          quasi: TemplateLiteral[183,186]
            quasis: TemplateElement[184,185] value={"raw":"t","cooked":"t"} tail
    handler: CatchClause[187,216]
      param: Identifier[193,194] name="e"
      body: BlockStatement[195,216]
        body: ExpressionStatement[196,215]
          expression: CallExpression[196,215]
            callee: MemberExpression[196,207]
              object: Identifier[196,203] name="console"
              property: Identifier[204,207] name="log"
            arguments: MemberExpression[208,214]
              object: Identifier[208,209] name="e"
              property: Identifier[210,214] name="name"
```

## prints {"mode":"beautify"}: code

```
try {
  new true();
} catch (e) {
  console.log(e.name);
}
try {
  new false();
} catch (e) {
  console.log(e.name);
}
console.log(false.a, true.a, false ** 2, [false][0]);
try {
  false();
} catch (e) {
  console.log(e.name);
}
try {
  false`t`;
} catch (e) {
  console.log(e.name);
}
```

## prints {"mode":"minify"}: code

```
try{new true}catch(e){console.log(e.name)}try{new false}catch(e){console.log(e.name)}console.log(false.a,true.a,false**2,[false][0]);try{false()}catch(e){console.log(e.name)}try{false`t`}catch(e){console.log(e.name)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
try{new(!0)}catch(e){console.log(e.name)}try{new(!1)}catch(e){console.log(e.name)}console.log((!1).a,(!0).a,0,!1);try{(!1)()}catch(e){console.log(e.name)}try{(!1)`t`}catch(e){console.log(e.name)}
```

## prints {"mode":"copy"}: code

```
try{new true}catch(e){console.log(e.name)}try{new false}catch(e){console.log(e.name)}console.log(false.a,true.a,false**2,[false][0]);try{false()}catch(e){console.log(e.name)}try{false`t`}catch(e){console.log(e.name)}
```
