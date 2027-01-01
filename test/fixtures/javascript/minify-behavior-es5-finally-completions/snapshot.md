## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] function[17,25] name[26,32] ([32,33] name[33,37] )[37,38] {[39,40] try[42,45] {[46,47] if[50,52] ([53,54] name[54,58] ==/!=/===/!==[59,62] num[63,64] )[64,65] return[66,72] string[73,78|74,77]="try" ;[78,79] throw[82,87] string[88,96|89,95]="thrown" ;[96,97] }[99,100] catch[101,106] ([107,108] name[108,113] )[113,114] {[115,116] name[119,125] .[125,126] name[126,130] ([130,131] name[131,136] )[136,137] ;[137,138] return[141,147] string[148,155|149,154]="catch" ;[155,156] }[158,159] finally[160,167] {[168,169] name[172,178] .[178,179] name[179,183] ([183,184] string[184,194|185,193]="finally:" +/-[195,196] name[197,201] )[201,202] ;[202,203] if[206,208] ([209,210] name[210,214] ==/!=/===/!==[215,218] num[219,220] )[220,221] return[222,228] string[229,239|230,238]="override" ;[239,240] }[242,243] }[244,245] name[246,253] .[253,254] name[254,257] ([257,258] name[258,264] ([264,265] num[265,266] )[266,267] ,[267,268] name[269,275] ([275,276] num[276,277] )[277,278] ,[278,279] name[280,286] ([286,287] num[287,288] )[288,289] )[289,290] ;[290,291] name[292,297] :[297,298] for[299,302] ([303,304] var[304,307] name[308,313] =[314,315] num[316,317] ;[317,318] name[319,324] </>/<=/>=[325,326] num[327,328] ;[328,329] name[330,335] ++/--[335,337] )[337,338] {[339,340] try[342,345] {[346,347] if[350,352] ([353,354] name[354,359] ==/!=/===/!==[360,363] num[364,365] )[365,366] continue[367,375] ;[375,376] if[379,381] ([382,383] name[383,388] ==/!=/===/!==[389,392] num[393,394] )[394,395] break[396,401] name[402,407] ;[407,408] }[410,411] finally[412,419] {[420,421] name[422,428] .[428,429] name[429,433] ([433,434] string[434,441|435,440]="loop:" +/-[442,443] name[444,449] )[449,450] ;[450,451] }[452,453] }[454,455] name[456,463] .[463,464] name[464,467] ([467,468] name[468,474] .[474,475] name[475,479] ([479,480] string[480,483|481,482]="|" )[483,484] )[484,485] ;[485,486] end=487
```

## parses: tree

```
Program[0,487] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: FunctionDeclaration[17,245]
    id: Identifier[26,32] name="finish"
    params: Identifier[33,37] name="kind"
    body: BlockStatement[39,245]
      body: TryStatement[42,243]
        block: BlockStatement[46,100]
          body[0]: IfStatement[50,79]
            test: BinaryExpression[54,64] operator="==="
              left: Identifier[54,58] name="kind"
              right: Literal[63,64] value=0 raw="0"
            consequent: ReturnStatement[66,79]
              argument: Literal[73,78] value="try" raw="\"try\""
          body[1]: ThrowStatement[82,97]
            argument: Literal[88,96] value="thrown" raw="\"thrown\""
        handler: CatchClause[101,159]
          param: Identifier[108,113] name="error"
          body: BlockStatement[115,159]
            body[0]: ExpressionStatement[119,138]
              expression: CallExpression[119,137]
                callee: MemberExpression[119,130]
                  object: Identifier[119,125] name="events"
                  property: Identifier[126,130] name="push"
                arguments: Identifier[131,136] name="error"
            body[1]: ReturnStatement[141,156]
              argument: Literal[148,155] value="catch" raw="\"catch\""
        finalizer: BlockStatement[168,243]
          body[0]: ExpressionStatement[172,203]
            expression: CallExpression[172,202]
              callee: MemberExpression[172,183]
                object: Identifier[172,178] name="events"
                property: Identifier[179,183] name="push"
              arguments: BinaryExpression[184,201] operator="+"
                left: Literal[184,194] value="finally:" raw="\"finally:\""
                right: Identifier[197,201] name="kind"
          body[1]: IfStatement[206,240]
            test: BinaryExpression[210,220] operator="==="
              left: Identifier[210,214] name="kind"
              right: Literal[219,220] value=2 raw="2"
            consequent: ReturnStatement[222,240]
              argument: Literal[229,239] value="override" raw="\"override\""
  body[2]: ExpressionStatement[246,291]
    expression: CallExpression[246,290]
      callee: MemberExpression[246,257]
        object: Identifier[246,253] name="console"
        property: Identifier[254,257] name="log"
      arguments[0]: CallExpression[258,267]
        callee: Identifier[258,264] name="finish"
        arguments: Literal[265,266] value=0 raw="0"
      arguments[1]: CallExpression[269,278]
        callee: Identifier[269,275] name="finish"
        arguments: Literal[276,277] value=1 raw="1"
      arguments[2]: CallExpression[280,289]
        callee: Identifier[280,286] name="finish"
        arguments: Literal[287,288] value=2 raw="2"
  body[3]: LabeledStatement[292,455]
    label: Identifier[292,297] name="outer"
    body: ForStatement[299,455]
      init: VariableDeclaration[304,317] kind="var"
        declarations: VariableDeclarator[308,317]
          id: Identifier[308,313] name="index"
          init: Literal[316,317] value=0 raw="0"
      test: BinaryExpression[319,328] operator="<"
        left: Identifier[319,324] name="index"
        right: Literal[327,328] value=3 raw="3"
      update: UpdateExpression[330,337] operator="++"
        argument: Identifier[330,335] name="index"
      body: BlockStatement[339,455]
        body: TryStatement[342,453]
          block: BlockStatement[346,411]
            body[0]: IfStatement[350,376]
              test: BinaryExpression[354,365] operator="==="
                left: Identifier[354,359] name="index"
                right: Literal[364,365] value=0 raw="0"
              consequent: ContinueStatement[367,376]
            body[1]: IfStatement[379,408]
              test: BinaryExpression[383,394] operator="==="
                left: Identifier[383,388] name="index"
                right: Literal[393,394] value=1 raw="1"
              consequent: BreakStatement[396,408]
                label: Identifier[402,407] name="outer"
          finalizer: BlockStatement[420,453]
            body: ExpressionStatement[422,451]
              expression: CallExpression[422,450]
                callee: MemberExpression[422,433]
                  object: Identifier[422,428] name="events"
                  property: Identifier[429,433] name="push"
                arguments: BinaryExpression[434,449] operator="+"
                  left: Literal[434,441] value="loop:" raw="\"loop:\""
                  right: Identifier[444,449] name="index"
  body[4]: ExpressionStatement[456,486]
    expression: CallExpression[456,485]
      callee: MemberExpression[456,467]
        object: Identifier[456,463] name="console"
        property: Identifier[464,467] name="log"
      arguments: CallExpression[468,484]
        callee: MemberExpression[468,479]
          object: Identifier[468,474] name="events"
          property: Identifier[475,479] name="join"
        arguments: Literal[480,483] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function finish(kind) {
  try {
    if (kind === 0) return "try";
    throw "thrown";
  } catch (error) {
    events.push(error);
    return "catch";
  } finally {
    events.push("finally:" + kind);
    if (kind === 2) return "override";
  }
}
console.log(finish(0), finish(1), finish(2));
outer: for (var index = 0; index < 3; index++) {
  try {
    if (index === 0) continue;
    if (index === 1) break outer;
  } finally {
    events.push("loop:" + index);
  }
}
console.log(events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];function finish(kind){try{if(kind===0)return"try";throw"thrown"}catch(error){events.push(error);return"catch"}finally{events.push("finally:"+kind);if(kind===2)return"override"}}console.log(finish(0),finish(1),finish(2));outer:for(var index=0;index<3;index++){try{if(index===0)continue;if(index===1)break outer}finally{events.push("loop:"+index)}}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var events=[];function finish(kind){try{if(kind===0)return"try";throw"thrown"}catch(error){events.push(error);return"catch"}finally{events.push("finally:"+kind);if(kind===2)return"override"}}console.log(finish(0),finish(1),finish(2));outer:for(var index=0;index<3;index++){try{if(index===0)continue;if(index===1)break outer}finally{events.push("loop:"+index)}}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var events=[];function finish(kind){try{if(kind===0)return"try";throw"thrown"}catch(error){return events.push(error),"catch"}finally{if(events.push("finally:"+kind),kind===2)return"override"}}console.log(finish(0),finish(1),finish(2));for(var index=0;index<3;index++)try{if(index===0)continue;if(index===1)break}finally{events.push("loop:"+index)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var n=[];function e(e){try{if(e===0)return"try";throw"thrown"}catch(e){return n.push(e),"catch"}finally{if(n.push("finally:"+e),e===2)return"override"}}console.log(e(0),e(1),e(2));for(var r=0;r<3;r++)try{if(r===0)continue;if(r===1)break}finally{n.push("loop:"+r)}console.log(n.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var events=[];function finish(kind){try{if(kind===0)return"try";throw"thrown"}catch(error){return events.push(error),"catch"}finally{if(events.push("finally:"+kind),kind===2)return"override"}}console.log(finish(0),finish(1),finish(2));for(var index=0;index<3;index++)try{if(index===0)continue;if(index===1)break}finally{events.push("loop:"+index)}console.log(events.join("|"));
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var events=[]
function finish(n){try{if(n===0)return"try"
throw"thrown"}catch(n){events.push(n)
return"catch"}finally{events.push("finally:"+n)
if(n===2)return"override"}}console.log(finish(0),finish(1),finish(2))
for(var index=0;index<3;index++)try{if(index===0)continue
if(index===1)break}finally{events.push("loop:"+index)}console.log(events.join("|"))

```

## prints {"mode":"copy"}: code

```
var events = [];
function finish(kind) {
	try {
		if (kind === 0) return "try";
		throw "thrown";
	} catch (error) {
		events.push(error);
		return "catch";
	} finally {
		events.push("finally:" + kind);
		if (kind === 2) return "override";
	}
}
console.log(finish(0), finish(1), finish(2));
outer: for (var index = 0; index < 3; index++) {
	try {
		if (index === 0) continue;
		if (index === 1) break outer;
	} finally { events.push("loop:" + index); }
}
console.log(events.join("|"));

```
