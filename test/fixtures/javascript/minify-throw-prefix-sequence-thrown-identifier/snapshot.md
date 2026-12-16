## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] ,[19,20] name[21,24] ,[24,25] name[26,34] )[34,35] {[36,37] name[39,44] .[44,45] name[45,48] =[49,50] name[51,54] ;[54,55] name[57,62] .[62,63] name[63,66] =[67,68] name[69,77] ;[77,78] name[80,85] .[85,86] name[86,94] =[95,96] this[97,101] .[101,102] name[102,105] ;[105,106] throw[108,113] name[114,119] ;[119,120] }[121,122] var[123,126] name[127,133] =[134,135] {[136,137] }[137,138] ,[138,139] name[140,146] =[147,148] {[149,150] name[151,154] :[154,155] num[156,157] ,[157,158] name[159,163] :[163,164] name[165,169] }[170,171] ;[171,172] try[173,176] {[177,178] name[179,185] .[185,186] name[186,190] ([190,191] name[191,197] ,[197,198] num[199,200] ,[200,201] num[202,203] )[203,204] ;[204,205] }[206,207] catch[208,213] ([214,215] name[215,220] )[220,221] {[222,223] name[225,232] .[232,233] name[233,236] ([236,237] name[237,242] ==/!=/===/!==[243,246] name[247,253] ,[253,254] name[255,260] .[260,261] name[261,264] ,[264,265] name[266,271] .[271,272] name[272,275] ,[275,276] name[277,282] .[282,283] name[283,291] )[291,292] ;[292,293] }[294,295] end=296
```

## parses: tree

```
Program[0,296] sourceType="module"
  body[0]: FunctionDeclaration[0,122]
    id: Identifier[9,13] name="fail"
    params[0]: Identifier[14,19] name="error"
    params[1]: Identifier[21,24] name="end"
    params[2]: Identifier[26,34] name="location"
    body: BlockStatement[36,122]
      body[0]: ExpressionStatement[39,55]
        expression: AssignmentExpression[39,54] operator="="
          left: MemberExpression[39,48]
            object: Identifier[39,44] name="error"
            property: Identifier[45,48] name="pos"
          right: Identifier[51,54] name="end"
      body[1]: ExpressionStatement[57,78]
        expression: AssignmentExpression[57,77] operator="="
          left: MemberExpression[57,66]
            object: Identifier[57,62] name="error"
            property: Identifier[63,66] name="loc"
          right: Identifier[69,77] name="location"
      body[2]: ExpressionStatement[80,106]
        expression: AssignmentExpression[80,105] operator="="
          left: MemberExpression[80,94]
            object: Identifier[80,85] name="error"
            property: Identifier[86,94] name="raisedAt"
          right: MemberExpression[97,105]
            object: ThisExpression[97,101]
            property: Identifier[102,105] name="pos"
      body[3]: ThrowStatement[108,120]
        argument: Identifier[114,119] name="error"
  body[1]: VariableDeclaration[123,172] kind="var"
    declarations[0]: VariableDeclarator[127,138]
      id: Identifier[127,133] name="marker"
      init: ObjectExpression[136,138]
    declarations[1]: VariableDeclarator[140,171]
      id: Identifier[140,146] name="holder"
      init: ObjectExpression[149,171]
        properties[0]: Property[151,157] kind="init"
          key: Identifier[151,154] name="pos"
          value: Literal[156,157] value=3 raw="3"
        properties[1]: Property[159,169] kind="init"
          key: Identifier[159,163] name="fail"
          value: Identifier[165,169] name="fail"
  body[2]: TryStatement[173,295]
    block: BlockStatement[177,207]
      body: ExpressionStatement[179,205]
        expression: CallExpression[179,204]
          callee: MemberExpression[179,190]
            object: Identifier[179,185] name="holder"
            property: Identifier[186,190] name="fail"
          arguments[0]: Identifier[191,197] name="marker"
          arguments[1]: Literal[199,200] value=1 raw="1"
          arguments[2]: Literal[202,203] value=2 raw="2"
    handler: CatchClause[208,295]
      param: Identifier[215,220] name="error"
      body: BlockStatement[222,295]
        body: ExpressionStatement[225,293]
          expression: CallExpression[225,292]
            callee: MemberExpression[225,236]
              object: Identifier[225,232] name="console"
              property: Identifier[233,236] name="log"
            arguments[0]: BinaryExpression[237,253] operator="==="
              left: Identifier[237,242] name="error"
              right: Identifier[247,253] name="marker"
            arguments[1]: MemberExpression[255,264]
              object: Identifier[255,260] name="error"
              property: Identifier[261,264] name="pos"
            arguments[2]: MemberExpression[266,275]
              object: Identifier[266,271] name="error"
              property: Identifier[272,275] name="loc"
            arguments[3]: MemberExpression[277,291]
              object: Identifier[277,282] name="error"
              property: Identifier[283,291] name="raisedAt"
```

## prints {"mode":"beautify"}: code

```
function fail(error, end, location) {
  error.pos = end;
  error.loc = location;
  error.raisedAt = this.pos;
  throw error;
}
var marker = {}, holder = { pos: 3, fail: fail };
try {
  holder.fail(marker, 1, 2);
} catch (error) {
  console.log(error === marker, error.pos, error.loc, error.raisedAt);
}
```

## prints {"mode":"minify"}: code

```
function fail(error,end,location){error.pos=end;error.loc=location;error.raisedAt=this.pos;throw error}var marker={},holder={pos:3,fail:fail};try{holder.fail(marker,1,2)}catch(error){console.log(error===marker,error.pos,error.loc,error.raisedAt)}
```

## prints {"mode":"minify","compress":{"defaults":false,"sequences":true},"mangle":false}: code

```
function fail(error,end,location){error.pos=end,error.loc=location,error.raisedAt=this.pos;throw error}var marker={},holder={pos:3,fail:fail};try{holder.fail(marker,1,2)}catch(error){console.log(error===marker,error.pos,error.loc,error.raisedAt)}
```

## prints {"mode":"copy"}: code

```
function fail(error, end, location) {
	error.pos = end;
	error.loc = location;
	error.raisedAt = this.pos;
	throw error;
}
var marker = {}, holder = { pos: 3, fail: fail };
try { holder.fail(marker, 1, 2); } catch (error) {
	console.log(error === marker, error.pos, error.loc, error.raisedAt);
}

```
