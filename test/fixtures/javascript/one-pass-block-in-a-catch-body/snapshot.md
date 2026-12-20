## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] function[14,22] name[23,27] ([27,28] )[28,29] {[30,31] throw[33,38] new[39,42] name[43,48] ([48,49] string[49,52|50,51]="x" )[52,53] ;[53,54] }[55,56] function[57,65] name[66,71] ([71,72] )[72,73] {[74,75] try[77,80] {[81,82] name[85,89] ([89,90] )[90,91] ;[91,92] }[94,95] catch[96,101] ([102,103] name[103,108] )[108,109] {[110,111] name[114,117] .[117,118] name[118,122] ([122,123] num[123,124] )[124,125] ;[125,126] {[129,130] name[134,137] .[137,138] name[138,142] ([142,143] name[143,148] .[148,149] name[149,156] )[156,157] ;[157,158] }[161,162] }[164,165] }[166,167] function[168,176] name[177,183] ([183,184] )[184,185] {[186,187] try[189,192] {[193,194] name[197,201] ([201,202] )[202,203] ;[203,204] }[206,207] catch[208,213] ([214,215] name[215,220] )[220,221] {[222,223] name[226,229] .[229,230] name[230,234] ([234,235] num[235,236] )[236,237] ;[237,238] {[241,242] name[246,249] name[250,254] =[255,256] name[257,260] .[260,261] name[261,267] ;[267,268] name[272,275] .[275,276] name[276,280] ([280,281] name[281,285] )[285,286] ;[286,287] }[290,291] }[293,294] }[295,296] function[297,305] name[306,314] ([314,315] )[315,316] {[317,318] try[320,323] {[324,325] name[328,332] ([332,333] )[333,334] ;[334,335] }[337,338] catch[339,344] ([345,346] name[346,351] )[351,352] {[353,354] {[357,358] name[362,365] name[366,371] =[372,373] string[374,381|375,380]="inner" ;[381,382] name[386,389] .[389,390] name[390,394] ([394,395] name[395,400] ,[400,401] typeof[402,408] name[409,414] )[414,415] ;[415,416] }[419,420] name[423,426] .[426,427] name[427,431] ([431,432] name[432,437] .[437,438] name[438,445] )[445,446] ;[446,447] }[449,450] }[451,452] name[453,458] ([458,459] )[459,460] ;[460,461] name[462,468] ([468,469] )[469,470] ;[470,471] name[472,480] ([480,481] )[481,482] ;[482,483] name[484,491] .[491,492] name[492,495] ([495,496] name[496,499] )[499,500] ;[500,501] end=502
```

## parses: tree

```
Program[0,502] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: FunctionDeclaration[14,56]
    id: Identifier[23,27] name="fail"
    body: BlockStatement[30,56]
      body: ThrowStatement[33,54]
        argument: NewExpression[39,53]
          callee: Identifier[43,48] name="Error"
          arguments: Literal[49,52] value="x" raw="\"x\""
  body[2]: FunctionDeclaration[57,167]
    id: Identifier[66,71] name="plain"
    body: BlockStatement[74,167]
      body: TryStatement[77,165]
        block: BlockStatement[81,95]
          body: ExpressionStatement[85,92]
            expression: CallExpression[85,91]
              callee: Identifier[85,89] name="fail"
        handler: CatchClause[96,165]
          param: Identifier[103,108] name="error"
          body: BlockStatement[110,165]
            body[0]: ExpressionStatement[114,126]
              expression: CallExpression[114,125]
                callee: MemberExpression[114,122]
                  object: Identifier[114,117] name="log"
                  property: Identifier[118,122] name="push"
                arguments: Literal[123,124] value=1 raw="1"
            body[1]: BlockStatement[129,162]
              body: ExpressionStatement[134,158]
                expression: CallExpression[134,157]
                  callee: MemberExpression[134,142]
                    object: Identifier[134,137] name="log"
                    property: Identifier[138,142] name="push"
                  arguments: MemberExpression[143,156]
                    object: Identifier[143,148] name="error"
                    property: Identifier[149,156] name="message"
  body[3]: FunctionDeclaration[168,296]
    id: Identifier[177,183] name="folded"
    body: BlockStatement[186,296]
      body: TryStatement[189,294]
        block: BlockStatement[193,207]
          body: ExpressionStatement[197,204]
            expression: CallExpression[197,203]
              callee: Identifier[197,201] name="fail"
        handler: CatchClause[208,294]
          param: Identifier[215,220] name="error"
          body: BlockStatement[222,294]
            body[0]: ExpressionStatement[226,238]
              expression: CallExpression[226,237]
                callee: MemberExpression[226,234]
                  object: Identifier[226,229] name="log"
                  property: Identifier[230,234] name="push"
                arguments: Literal[235,236] value=2 raw="2"
            body[1]: BlockStatement[241,291]
              body[0]: VariableDeclaration[246,268] kind="let"
                declarations: VariableDeclarator[250,267]
                  id: Identifier[250,254] name="size"
                  init: MemberExpression[257,267]
                    object: Identifier[257,260] name="log"
                    property: Identifier[261,267] name="length"
              body[1]: ExpressionStatement[272,287]
                expression: CallExpression[272,286]
                  callee: MemberExpression[272,280]
                    object: Identifier[272,275] name="log"
                    property: Identifier[276,280] name="push"
                  arguments: Identifier[281,285] name="size"
  body[4]: FunctionDeclaration[297,452]
    id: Identifier[306,314] name="shadowed"
    body: BlockStatement[317,452]
      body: TryStatement[320,450]
        block: BlockStatement[324,338]
          body: ExpressionStatement[328,335]
            expression: CallExpression[328,334]
              callee: Identifier[328,332] name="fail"
        handler: CatchClause[339,450]
          param: Identifier[346,351] name="error"
          body: BlockStatement[353,450]
            body[0]: BlockStatement[357,420]
              body[0]: VariableDeclaration[362,382] kind="let"
                declarations: VariableDeclarator[366,381]
                  id: Identifier[366,371] name="error"
                  init: Literal[374,381] value="inner" raw="\"inner\""
              body[1]: ExpressionStatement[386,416]
                expression: CallExpression[386,415]
                  callee: MemberExpression[386,394]
                    object: Identifier[386,389] name="log"
                    property: Identifier[390,394] name="push"
                  arguments[0]: Identifier[395,400] name="error"
                  arguments[1]: UnaryExpression[402,414] prefix operator="typeof"
                    argument: Identifier[409,414] name="error"
            body[1]: ExpressionStatement[423,447]
              expression: CallExpression[423,446]
                callee: MemberExpression[423,431]
                  object: Identifier[423,426] name="log"
                  property: Identifier[427,431] name="push"
                arguments: MemberExpression[432,445]
                  object: Identifier[432,437] name="error"
                  property: Identifier[438,445] name="message"
  body[5]: ExpressionStatement[453,461]
    expression: CallExpression[453,460]
      callee: Identifier[453,458] name="plain"
  body[6]: ExpressionStatement[462,471]
    expression: CallExpression[462,470]
      callee: Identifier[462,468] name="folded"
  body[7]: ExpressionStatement[472,483]
    expression: CallExpression[472,482]
      callee: Identifier[472,480] name="shadowed"
  body[8]: ExpressionStatement[484,501]
    expression: CallExpression[484,500]
      callee: MemberExpression[484,495]
        object: Identifier[484,491] name="console"
        property: Identifier[492,495] name="log"
      arguments: Identifier[496,499] name="log"
```

## prints {"mode":"beautify"}: code

```
var log = [];
function fail() {
  throw new Error("x");
}
function plain() {
  try {
    fail();
  } catch (error) {
    log.push(1);
    {
      log.push(error.message);
    }
  }
}
function folded() {
  try {
    fail();
  } catch (error) {
    log.push(2);
    {
      let size = log.length;
      log.push(size);
    }
  }
}
function shadowed() {
  try {
    fail();
  } catch (error) {
    {
      let error = "inner";
      log.push(error, typeof error);
    }
    log.push(error.message);
  }
}
plain();
folded();
shadowed();
console.log(log);
```

## prints {"mode":"minify"}: code

```
var log=[];function fail(){throw new Error("x")}function plain(){try{fail()}catch(error){log.push(1);{log.push(error.message)}}}function folded(){try{fail()}catch(error){log.push(2);{let size=log.length;log.push(size)}}}function shadowed(){try{fail()}catch(error){{let error="inner";log.push(error,typeof error)}log.push(error.message)}}plain();folded();shadowed();console.log(log);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var log=[];function fail(){throw Error("x")}function plain(){try{fail()}catch(error){log.push(1),log.push(error.message)}}function folded(){try{fail()}catch(error){log.push(2);{let size=log.length;log.push(size)}}}function shadowed(){try{fail()}catch(error){log.push("inner","string"),log.push(error.message)}}plain(),folded(),shadowed(),console.log(log);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var log=[];function fail(){throw Error("x")}function plain(){try{fail()}catch(r){log.push(1),log.push(r.message)}}function folded(){try{fail()}catch(r){log.push(2);{let r=log.length;log.push(r)}}}function shadowed(){try{fail()}catch(r){log.push("inner","string"),log.push(r.message)}}plain(),folded(),shadowed(),console.log(log);
```

## prints {"mode":"copy"}: code

```
var log = [];
function fail() {
	throw new Error("x");
}
function plain() {
	try {
		fail();
	} catch (error) {
		log.push(1);
		{
			log.push(error.message);
		}
	}
}
function folded() {
	try {
		fail();
	} catch (error) {
		log.push(2);
		{
			let size = log.length;
			log.push(size);
		}
	}
}
function shadowed() {
	try {
		fail();
	} catch (error) {
		{
			let error = "inner";
			log.push(error, typeof error);
		}
		log.push(error.message);
	}
}
plain();
folded();
shadowed();
console.log(log);

```
