## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ,[11,12] name[12,15] =[15,16] {[16,17] name[17,25] ([25,26] )[26,27] {[27,28] name[28,32] .[32,33] name[33,37] ([37,38] string[38,46|39,45]="static" )[46,47] ;[47,48] return[48,54] string[55,66|56,65]="prototype" }[66,67] }[67,68] ;[68,69] try[69,72] {[72,73] for[73,76] ([76,77] var[77,80] name[81,83] =[83,84] [[84,85] class[85,90] {[90,91] name[91,97] [[97,98] name[98,101] ][101,102] ([102,103] )[103,104] {[104,105] }[105,106] }[106,107] ][107,108] ;[108,109] false[109,114] ;[114,115] )[115,116] {[116,117] var[117,120] name[121,122] =[122,123] num[123,124] }[124,125] }[125,126] catch[126,131] ([131,132] name[132,137] )[137,138] {[138,139] name[139,143] .[143,144] name[144,148] ([148,149] name[149,154] .[154,155] name[155,159] )[159,160] }[160,161] var[161,164] name[165,170] =[170,171] {[171,172] name[172,180] ([180,181] )[181,182] {[182,183] name[183,187] .[187,188] name[188,192] ([192,193] string[193,203|194,202]="instance" )[203,204] ;[204,205] return[205,211] string[212,220|213,219]="method" }[220,221] }[221,222] ;[222,223] for[223,226] ([226,227] var[227,230] name[231,233] =[233,234] [[234,235] class[235,240] {[240,241] [[241,242] name[242,247] ][247,248] ([248,249] )[249,250] {[250,251] }[251,252] }[252,253] ][253,254] ;[254,255] false[255,260] ;[260,261] )[261,262] {[262,263] var[263,266] name[267,268] =[268,269] num[269,270] }[270,271] name[271,278] .[278,279] name[279,282] ([282,283] name[283,287] .[287,288] name[288,292] ([292,293] string[293,296|294,295]="|" )[296,297] )[297,298] ;[298,299] end=300
```

## parses: tree

```
Program[0,300] sourceType="module"
  body[0]: VariableDeclaration[0,69] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
    declarations[1]: VariableDeclarator[12,68]
      id: Identifier[12,15] name="key"
      init: ObjectExpression[16,68]
        properties: Property[17,67] method kind="init"
          key: Identifier[17,25] name="toString"
          value: FunctionExpression[25,67]
            body: BlockStatement[27,67]
              body[0]: ExpressionStatement[28,48]
                expression: CallExpression[28,47]
                  callee: MemberExpression[28,37]
                    object: Identifier[28,32] name="seen"
                    property: Identifier[33,37] name="push"
                  arguments: Literal[38,46] value="static" raw="\"static\""
              body[1]: ReturnStatement[48,66]
                argument: Literal[55,66] value="prototype" raw="\"prototype\""
  body[1]: TryStatement[69,161]
    block: BlockStatement[72,126]
      body: ForStatement[73,125]
        init: VariableDeclaration[77,108] kind="var"
          declarations: VariableDeclarator[81,108]
            id: Identifier[81,83] name="se"
            init: ArrayExpression[84,108]
              elements: ClassExpression[85,107]
                body: ClassBody[90,107]
                  body: MethodDefinition[91,106] computed static kind="method"
                    key: Identifier[98,101] name="key"
                    value: FunctionExpression[102,106]
                      body: BlockStatement[104,106]
        test: Literal[109,114] value=false raw="false"
        body: BlockStatement[116,125]
          body: VariableDeclaration[117,124] kind="var"
            declarations: VariableDeclarator[121,124]
              id: Identifier[121,122] name="a"
              init: Literal[123,124] value=0 raw="0"
    handler: CatchClause[126,161]
      param: Identifier[132,137] name="error"
      body: BlockStatement[138,161]
        body: ExpressionStatement[139,160]
          expression: CallExpression[139,160]
            callee: MemberExpression[139,148]
              object: Identifier[139,143] name="seen"
              property: Identifier[144,148] name="push"
            arguments: MemberExpression[149,159]
              object: Identifier[149,154] name="error"
              property: Identifier[155,159] name="name"
  body[2]: VariableDeclaration[161,223] kind="var"
    declarations: VariableDeclarator[165,222]
      id: Identifier[165,170] name="other"
      init: ObjectExpression[171,222]
        properties: Property[172,221] method kind="init"
          key: Identifier[172,180] name="toString"
          value: FunctionExpression[180,221]
            body: BlockStatement[182,221]
              body[0]: ExpressionStatement[183,205]
                expression: CallExpression[183,204]
                  callee: MemberExpression[183,192]
                    object: Identifier[183,187] name="seen"
                    property: Identifier[188,192] name="push"
                  arguments: Literal[193,203] value="instance" raw="\"instance\""
              body[1]: ReturnStatement[205,220]
                argument: Literal[212,220] value="method" raw="\"method\""
  body[3]: ForStatement[223,271]
    init: VariableDeclaration[227,254] kind="var"
      declarations: VariableDeclarator[231,254]
        id: Identifier[231,233] name="si"
        init: ArrayExpression[234,254]
          elements: ClassExpression[235,253]
            body: ClassBody[240,253]
              body: MethodDefinition[241,252] computed kind="method"
                key: Identifier[242,247] name="other"
                value: FunctionExpression[248,252]
                  body: BlockStatement[250,252]
    test: Literal[255,260] value=false raw="false"
    body: BlockStatement[262,271]
      body: VariableDeclaration[263,270] kind="var"
        declarations: VariableDeclarator[267,270]
          id: Identifier[267,268] name="b"
          init: Literal[269,270] value=0 raw="0"
  body[4]: ExpressionStatement[271,299]
    expression: CallExpression[271,298]
      callee: MemberExpression[271,282]
        object: Identifier[271,278] name="console"
        property: Identifier[279,282] name="log"
      arguments: CallExpression[283,297]
        callee: MemberExpression[283,292]
          object: Identifier[283,287] name="seen"
          property: Identifier[288,292] name="join"
        arguments: Literal[293,296] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var seen = [],
key =
  {
    toString() {
      seen.push("static");
      return "prototype";
    }
  };
try {
  for (
    var se =
      [
        class {
          static [key]() {}
        }
      ]; false;
  ) {
    var a = 0;
  }
} catch (error) {
  seen.push(error.name);
}
var other =
  {
    toString() {
      seen.push("instance");
      return "method";
    }
  };
for (
  var si =
    [
      class {
        [other]() {}
      }
    ]; false;
) {
  var b = 0;
}
console.log(seen.join("|"));
```

## prints {"mode":"minify"}: code

```
var seen=[],key={toString(){seen.push("static");return"prototype"}};try{for(var se=[class{static[key](){}}];false;){var a=0}}catch(error){seen.push(error.name)}var other={toString(){seen.push("instance");return"method"}};for(var si=[class{[other](){}}];false;){var b=0}console.log(seen.join("|"));
```

## prints {"ecma":2020,"module":false,"compress":{},"mangle":false,"mode":"minify"}: code

```
var seen=[],key={toString:()=>(seen.push(`static`),`prototype`)};try{var se=[class{static[key](){}}],a}catch(error){seen.push(error.name)}var other={toString:()=>(seen.push(`instance`),`method`)},si=[class{[other](){}}],b;console.log(seen.join(`|`));
```

## prints {"mode":"copy"}: code

```
var seen=[],key={toString(){seen.push("static");return "prototype"}};try{for(var se=[class{static[key](){}}];false;){var a=0}}catch(error){seen.push(error.name)}var other={toString(){seen.push("instance");return "method"}};for(var si=[class{[other](){}}];false;){var b=0}console.log(seen.join("|"));

```
