## tokenizes: tokens

```
try[0,3] {[3,4] name[4,5] =[5,6] name[6,15] .[15,16] name[16,17] }[17,18] catch[18,23] ([23,24] name[24,25] )[25,26] {[26,27] name[27,34] .[34,35] name[35,38] ([38,39] name[39,40] .[40,41] name[41,45] )[45,46] }[46,47] try[47,50] {[50,51] name[51,60] [[60,61] num[61,62] ][62,63] }[63,64] catch[64,69] ([69,70] name[70,71] )[71,72] {[72,73] name[73,80] .[80,81] name[81,84] ([84,85] name[85,86] .[86,87] name[87,91] )[91,92] }[92,93] try[93,96] {[96,97] name[97,106] ([106,107] )[107,108] }[108,109] catch[109,114] ([114,115] name[115,116] )[116,117] {[117,118] name[118,125] .[125,126] name[126,129] ([129,130] name[130,131] .[131,132] name[132,136] )[136,137] }[137,138] try[138,141] {[141,142] new[142,145] name[146,155] }[155,156] catch[156,161] ([161,162] name[162,163] )[163,164] {[164,165] name[165,172] .[172,173] name[173,176] ([176,177] name[177,178] .[178,179] name[179,183] )[183,184] }[184,185] try[185,188] {[188,189] name[189,198] `[198,199] template[199,200] `[200,201] }[201,202] catch[202,207] ([207,208] name[208,209] )[209,210] {[210,211] name[211,218] .[218,219] name[219,222] ([222,223] name[223,224] .[224,225] name[225,229] )[229,230] }[230,231] name[231,238] .[238,239] name[239,242] ([242,243] delete[243,249] name[250,259] )[259,260] ;[260,261] ([261,262] function[262,270] ([270,271] name[271,280] )[280,281] {[281,282] name[282,289] .[289,290] name[290,293] ([293,294] name[294,303] .[303,304] name[304,305] )[305,306] }[306,307] )[307,308] ([308,309] {[309,310] name[310,311] :[311,312] num[312,313] }[313,314] )[314,315] end=315
```

## parses: tree

```
Program[0,315] sourceType="script"
  body[0]: TryStatement[0,47]
    block: BlockStatement[3,18]
      body: ExpressionStatement[4,17]
        expression: AssignmentExpression[4,17] operator="="
          left: Identifier[4,5] name="x"
          right: MemberExpression[6,17]
            object: Identifier[6,15] name="undefined"
            property: Identifier[16,17] name="a"
    handler: CatchClause[18,47]
      param: Identifier[24,25] name="e"
      body: BlockStatement[26,47]
        body: ExpressionStatement[27,46]
          expression: CallExpression[27,46]
            callee: MemberExpression[27,38]
              object: Identifier[27,34] name="console"
              property: Identifier[35,38] name="log"
            arguments: MemberExpression[39,45]
              object: Identifier[39,40] name="e"
              property: Identifier[41,45] name="name"
  body[1]: TryStatement[47,93]
    block: BlockStatement[50,64]
      body: ExpressionStatement[51,63]
        expression: MemberExpression[51,63] computed
          object: Identifier[51,60] name="undefined"
          property: Literal[61,62] value=0 raw="0"
    handler: CatchClause[64,93]
      param: Identifier[70,71] name="e"
      body: BlockStatement[72,93]
        body: ExpressionStatement[73,92]
          expression: CallExpression[73,92]
            callee: MemberExpression[73,84]
              object: Identifier[73,80] name="console"
              property: Identifier[81,84] name="log"
            arguments: MemberExpression[85,91]
              object: Identifier[85,86] name="e"
              property: Identifier[87,91] name="name"
  body[2]: TryStatement[93,138]
    block: BlockStatement[96,109]
      body: ExpressionStatement[97,108]
        expression: CallExpression[97,108]
          callee: Identifier[97,106] name="undefined"
    handler: CatchClause[109,138]
      param: Identifier[115,116] name="e"
      body: BlockStatement[117,138]
        body: ExpressionStatement[118,137]
          expression: CallExpression[118,137]
            callee: MemberExpression[118,129]
              object: Identifier[118,125] name="console"
              property: Identifier[126,129] name="log"
            arguments: MemberExpression[130,136]
              object: Identifier[130,131] name="e"
              property: Identifier[132,136] name="name"
  body[3]: TryStatement[138,185]
    block: BlockStatement[141,156]
      body: ExpressionStatement[142,155]
        expression: NewExpression[142,155]
          callee: Identifier[146,155] name="undefined"
    handler: CatchClause[156,185]
      param: Identifier[162,163] name="e"
      body: BlockStatement[164,185]
        body: ExpressionStatement[165,184]
          expression: CallExpression[165,184]
            callee: MemberExpression[165,176]
              object: Identifier[165,172] name="console"
              property: Identifier[173,176] name="log"
            arguments: MemberExpression[177,183]
              object: Identifier[177,178] name="e"
              property: Identifier[179,183] name="name"
  body[4]: TryStatement[185,231]
    block: BlockStatement[188,202]
      body: ExpressionStatement[189,201]
        expression: TaggedTemplateExpression[189,201]
          tag: Identifier[189,198] name="undefined"
          quasi: TemplateLiteral[198,201]
            quasis: TemplateElement[199,200] value={"raw":"t","cooked":"t"} tail
    handler: CatchClause[202,231]
      param: Identifier[208,209] name="e"
      body: BlockStatement[210,231]
        body: ExpressionStatement[211,230]
          expression: CallExpression[211,230]
            callee: MemberExpression[211,222]
              object: Identifier[211,218] name="console"
              property: Identifier[219,222] name="log"
            arguments: MemberExpression[223,229]
              object: Identifier[223,224] name="e"
              property: Identifier[225,229] name="name"
  body[5]: ExpressionStatement[231,261]
    expression: CallExpression[231,260]
      callee: MemberExpression[231,242]
        object: Identifier[231,238] name="console"
        property: Identifier[239,242] name="log"
      arguments: UnaryExpression[243,259] prefix operator="delete"
        argument: Identifier[250,259] name="undefined"
  body[6]: ExpressionStatement[261,315]
    expression: CallExpression[261,315]
      callee: FunctionExpression[262,307]
        params: Identifier[271,280] name="undefined"
        body: BlockStatement[281,307]
          body: ExpressionStatement[282,306]
            expression: CallExpression[282,306]
              callee: MemberExpression[282,293]
                object: Identifier[282,289] name="console"
                property: Identifier[290,293] name="log"
              arguments: MemberExpression[294,305]
                object: Identifier[294,303] name="undefined"
                property: Identifier[304,305] name="a"
      arguments: ObjectExpression[309,314]
        properties: Property[310,313] kind="init"
          key: Identifier[310,311] name="a"
          value: Literal[312,313] value=1 raw="1"
```

## prints {"mode":"minify"}: code

```
throws: Deleting local variable in strict mode (1:243)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
try{x=(void 0).a}catch(e){console.log(e.name)}try{(void 0)[0]}catch(e){console.log(e.name)}try{(void 0)()}catch(e){console.log(e.name)}try{new(void 0)}catch(e){console.log(e.name)}try{(void 0)`t`}catch(e){console.log(e.name)}console.log(!1),console.log({a:1}.a);
```
