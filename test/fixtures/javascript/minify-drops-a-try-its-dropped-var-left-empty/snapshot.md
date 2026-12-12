## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] )[16,17] {[18,19] try[21,24] {[25,26] var[29,32] name[33,39] =[40,41] num[42,43] ;[43,44] }[46,47] catch[48,53] ([54,55] name[55,60] )[60,61] {[62,63] }[63,64] return[66,72] num[73,74] ;[74,75] }[76,77] function[78,86] name[87,96] ([96,97] )[97,98] {[99,100] try[102,105] {[106,107] var[110,113] name[114,120] =[121,122] num[123,124] ;[124,125] }[127,128] catch[129,134] ([135,136] name[136,141] )[141,142] {[143,144] var[147,150] name[151,155] ;[155,156] }[158,159] return[161,167] name[168,172] ;[172,173] }[174,175] function[176,184] name[185,193] ([193,194] )[194,195] {[196,197] try[199,202] {[203,204] var[207,210] name[211,217] =[218,219] num[220,221] ;[221,222] }[224,225] finally[226,233] {[234,235] name[238,242] ([242,243] )[243,244] ;[244,245] }[247,248] return[250,256] num[257,258] ;[258,259] }[260,261] function[262,270] name[271,279] ([279,280] )[280,281] {[282,283] try[285,288] {[289,290] var[293,296] name[297,303] =[304,305] name[306,310] ;[310,311] }[313,314] catch[315,320] ([321,322] name[322,327] )[327,328] {[329,330] }[330,331] return[333,339] num[340,341] ;[341,342] }[343,344] name[345,351] ([351,352] )[352,353] ;[353,354] name[355,364] ([364,365] )[365,366] ;[366,367] name[368,376] ([376,377] )[377,378] ;[378,379] name[380,388] ([388,389] )[389,390] ;[390,391] end=392
```

## parses: tree

```
Program[0,392] sourceType="module"
  body[0]: FunctionDeclaration[0,77]
    id: Identifier[9,15] name="caught"
    body: BlockStatement[18,77]
      body[0]: TryStatement[21,64]
        block: BlockStatement[25,47]
          body: VariableDeclaration[29,44] kind="var"
            declarations: VariableDeclarator[33,43]
              id: Identifier[33,39] name="unused"
              init: Literal[42,43] value=1 raw="1"
        handler: CatchClause[48,64]
          param: Identifier[55,60] name="error"
          body: BlockStatement[62,64]
      body[1]: ReturnStatement[66,75]
        argument: Literal[73,74] value=2 raw="2"
  body[1]: FunctionDeclaration[78,175]
    id: Identifier[87,96] name="caughtVar"
    body: BlockStatement[99,175]
      body[0]: TryStatement[102,159]
        block: BlockStatement[106,128]
          body: VariableDeclaration[110,125] kind="var"
            declarations: VariableDeclarator[114,124]
              id: Identifier[114,120] name="unused"
              init: Literal[123,124] value=1 raw="1"
        handler: CatchClause[129,159]
          param: Identifier[136,141] name="error"
          body: BlockStatement[143,159]
            body: VariableDeclaration[147,156] kind="var"
              declarations: VariableDeclarator[151,155]
                id: Identifier[151,155] name="kept"
      body[1]: ReturnStatement[161,173]
        argument: Identifier[168,172] name="kept"
  body[2]: FunctionDeclaration[176,261]
    id: Identifier[185,193] name="finished"
    body: BlockStatement[196,261]
      body[0]: TryStatement[199,248]
        block: BlockStatement[203,225]
          body: VariableDeclaration[207,222] kind="var"
            declarations: VariableDeclarator[211,221]
              id: Identifier[211,217] name="unused"
              init: Literal[220,221] value=1 raw="1"
        finalizer: BlockStatement[234,248]
          body: ExpressionStatement[238,245]
            expression: CallExpression[238,244]
              callee: Identifier[238,242] name="done"
      body[1]: ReturnStatement[250,259]
        argument: Literal[257,258] value=2 raw="2"
  body[3]: FunctionDeclaration[262,344]
    id: Identifier[271,279] name="throwing"
    body: BlockStatement[282,344]
      body[0]: TryStatement[285,331]
        block: BlockStatement[289,314]
          body: VariableDeclaration[293,311] kind="var"
            declarations: VariableDeclarator[297,310]
              id: Identifier[297,303] name="unused"
              init: Identifier[306,310] name="read"
        handler: CatchClause[315,331]
          param: Identifier[322,327] name="error"
          body: BlockStatement[329,331]
      body[1]: ReturnStatement[333,342]
        argument: Literal[340,341] value=2 raw="2"
  body[4]: ExpressionStatement[345,354]
    expression: CallExpression[345,353]
      callee: Identifier[345,351] name="caught"
  body[5]: ExpressionStatement[355,367]
    expression: CallExpression[355,366]
      callee: Identifier[355,364] name="caughtVar"
  body[6]: ExpressionStatement[368,379]
    expression: CallExpression[368,378]
      callee: Identifier[368,376] name="finished"
  body[7]: ExpressionStatement[380,391]
    expression: CallExpression[380,390]
      callee: Identifier[380,388] name="throwing"
```

## prints {"mode":"beautify"}: code

```
function caught() {
  try {
    var unused = 1;
  } catch (error) {}
  return 2;
}
function caughtVar() {
  try {
    var unused = 1;
  } catch (error) {
    var kept;
  }
  return kept;
}
function finished() {
  try {
    var unused = 1;
  } finally {
    done();
  }
  return 2;
}
function throwing() {
  try {
    var unused = read;
  } catch (error) {}
  return 2;
}
caught();
caughtVar();
finished();
throwing();
```

## prints {"mode":"minify"}: code

```
function caught(){try{var unused=1}catch(error){}return 2}function caughtVar(){try{var unused=1}catch(error){var kept}return kept}function finished(){try{var unused=1}finally{done()}return 2}function throwing(){try{var unused=read}catch(error){}return 2}caught();caughtVar();finished();throwing();
```

## prints {"mode":"minify","mangle":false}: code

```
function caught(){return 2}function caughtVar(){var kept}function finished(){return done(),2}function throwing(){try{read}catch(error){}return 2}caught(),caughtVar(),finished(),throwing();
```

## prints {"mode":"copy"}: code

```
function caught() {
	try {
		var unused = 1;
	} catch (error) {}
	return 2;
}
function caughtVar() {
	try {
		var unused = 1;
	} catch (error) {
		var kept;
	}
	return kept;
}
function finished() {
	try {
		var unused = 1;
	} finally {
		done();
	}
	return 2;
}
function throwing() {
	try {
		var unused = read;
	} catch (error) {}
	return 2;
}
caught();
caughtVar();
finished();
throwing();

```
